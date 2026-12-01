import React, { useMemo, useState } from 'react';
import { Calculator, MessageSquare, Check, Copy, Sparkles, ShieldCheck } from 'lucide-react';
import {
  ESTIMATOR_PRESETS,
  GRASS_CATEGORIES,
  BUSINESS_INFO,
  buildSmsLink,
} from '../data/siteContent';

function formatCurrency(val) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(val);
}

export function SquareFootageEstimator() {
  const [sqFt, setSqFt] = useState(5000);
  const [grassId, setGrassId] = useState('fescue');
  const [includeClayPrep, setIncludeClayPrep] = useState(true);
  const [includeIrrigationTieIn, setIncludeIrrigationTieIn] = useState(false);
  const [copied, setCopied] = useState(false);

  const selectedGrass = useMemo(
    () => GRASS_CATEGORIES.find((g) => g.id === grassId) || GRASS_CATEGORIES[0],
    [grassId]
  );

  const calculation = useMemo(() => {
    const safeSqFt = Math.max(1000, Math.min(35000, Number(sqFt) || 1000));
    const clayFactorLow = includeClayPrep ? 0.35 : 0;
    const clayFactorHigh = includeClayPrep ? 0.5 : 0;
    const irrigationAddLow = includeIrrigationTieIn ? 2200 : 0;
    const irrigationAddHigh = includeIrrigationTieIn ? 3400 : 0;

    const rawLow = safeSqFt * (selectedGrass.rateLow + clayFactorLow) + irrigationAddLow;
    const rawHigh = safeSqFt * (selectedGrass.rateHigh + clayFactorHigh) + irrigationAddHigh;

    // Cesar Palma specializes in $4,000+ full-yard transformations
    const low = Math.max(4000, Math.round(rawLow / 50) * 50);
    const high = Math.max(low + 900, Math.round(rawHigh / 50) * 50);
    const pallets = Math.ceil(safeSqFt / 450);

    return {
      safeSqFt,
      low,
      high,
      pallets,
      belowStandardThreshold: rawLow < 4000,
    };
  }, [sqFt, selectedGrass, includeClayPrep, includeIrrigationTieIn]);

  const quoteSummaryText = `Hi Cesar Palma Landscaping! Here are my lawn estimate specs:\n• Est. Size: ${calculation.safeSqFt.toLocaleString()} sq ft (~${calculation.pallets} pallets)\n• Grass Choice: ${selectedGrass.name}\n• Clay Prep & Grading: ${includeClayPrep ? 'Yes' : 'Standard prep'}\n• Irrigation Zone Tie-In: ${includeIrrigationTieIn ? 'Yes' : 'No'}\n• Estimator Bracket: ${formatCurrency(calculation.low)} – ${formatCurrency(calculation.high)}\nPlease schedule my precision laser site measurement!`;

  const smsHref = buildSmsLink(quoteSummaryText);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(quoteSummaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-white border border-[#E2DDD1] rounded-3xl shadow-lg shadow-[#0C2118]/5 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Inputs Panel */}
        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-8">
          {/* Step 1: Estimate Lawn Size */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="h-7 w-7 rounded-full bg-[#143326] text-[#D4A253] text-xs font-bold inline-flex items-center justify-center">
                  1
                </span>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#143326]">
                  Step 1: Estimate Lawn Size
                </h3>
              </div>
              <span className="text-xs font-semibold text-[#2F7A4D] bg-[#2F7A4D]/10 px-3 py-1 rounded-full">
                ~{calculation.pallets} sod pallets
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <label className="block">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#536159]">
                  Square Footage (sq ft)
                </span>
                <div className="mt-1.5 relative">
                  <input
                    type="number"
                    min={1000}
                    max={35000}
                    step={250}
                    value={sqFt}
                    onChange={(e) => setSqFt(Math.max(0, Number(e.target.value)))}
                    className="w-full px-4 py-3 pr-16 rounded-xl border border-[#D8D2C5] bg-[#F7F5F0] text-[#143326] font-bold text-lg focus:outline-none focus:ring-2 focus:ring-[#2F7A4D]"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-[#536159]">
                    sq ft
                  </span>
                </div>
              </label>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold text-[#536159]">
                  <span>1,500 sq ft</span>
                  <span className="text-[#143326] font-bold">
                    {calculation.safeSqFt.toLocaleString()} sq ft
                  </span>
                  <span>15,000+ sq ft</span>
                </div>
                <input
                  type="range"
                  min={1500}
                  max={15000}
                  step={250}
                  value={Math.min(15000, Math.max(1500, calculation.safeSqFt))}
                  onChange={(e) => setSqFt(Number(e.target.value))}
                  aria-label="Lawn square footage slider"
                  className="w-full turf-slider bg-[#E2DDD1]"
                />
              </div>
            </div>

            {/* Preset Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {ESTIMATOR_PRESETS.map((preset) => {
                const active = sqFt === preset.sqFt;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setSqFt(preset.sqFt)}
                    className={`px-3.5 py-2.5 rounded-xl border text-left transition-all ${
                      active
                        ? 'border-[#2F7A4D] bg-[#2F7A4D]/10 text-[#143326] ring-1 ring-[#2F7A4D]'
                        : 'border-[#E2DDD1] bg-[#F7F5F0] text-[#1C2420] hover:bg-[#EFECE4]'
                    }`}
                  >
                    <div className="text-xs font-bold">{preset.label}</div>
                    <div className="text-xs text-[#536159] mt-0.5">{preset.display}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <hr className="border-[#EFECE4]" />

          {/* Step 2: Choose Grass Category */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="h-7 w-7 rounded-full bg-[#143326] text-[#D4A253] text-xs font-bold inline-flex items-center justify-center">
                2
              </span>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#143326]">
                Step 2: Choose Grass Category
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {GRASS_CATEGORIES.map((grass) => {
                const selected = grass.id === grassId;
                return (
                  <label
                    key={grass.id}
                    className={`cursor-pointer rounded-2xl border p-4 transition-all flex items-start gap-3 ${
                      selected
                        ? 'border-[#2F7A4D] bg-[#2F7A4D]/8 ring-1 ring-[#2F7A4D]'
                        : 'border-[#E2DDD1] bg-[#F7F5F0]/60 hover:bg-[#EFECE4]/60'
                    }`}
                  >
                    <input
                      type="radio"
                      name="grassCategory"
                      value={grass.id}
                      checked={selected}
                      onChange={() => setGrassId(grass.id)}
                      className="mt-1 h-4 w-4 accent-[#2F7A4D]"
                    />
                    <div className="space-y-1">
                      <div className="font-bold text-sm text-[#143326]">{grass.name}</div>
                      <div className="text-xs font-semibold text-[#2F7A4D]">{grass.subtitle}</div>
                      <p className="text-xs text-[#536159] leading-relaxed">{grass.note}</p>
                    </div>
                  </label>
                );
              })}
            </div>

            {/* Optional Site Prep & Irrigation Add-ons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <label className="flex items-center gap-3 p-3.5 rounded-xl border border-[#E2DDD1] bg-[#F7F5F0]/60 cursor-pointer hover:bg-[#EFECE4]/50">
                <input
                  type="checkbox"
                  checked={includeClayPrep}
                  onChange={(e) => setIncludeClayPrep(e.target.checked)}
                  className="h-4 w-4 accent-[#2F7A4D] rounded"
                />
                <div>
                  <div className="text-xs font-bold text-[#143326]">
                    NC Red Clay Excavation &amp; Grading
                  </div>
                  <div className="text-[11px] text-[#536159]">
                    Recommended for drainage &amp; zero seams
                  </div>
                </div>
              </label>

              <label className="flex items-center gap-3 p-3.5 rounded-xl border border-[#E2DDD1] bg-[#F7F5F0]/60 cursor-pointer hover:bg-[#EFECE4]/50">
                <input
                  type="checkbox"
                  checked={includeIrrigationTieIn}
                  onChange={(e) => setIncludeIrrigationTieIn(e.target.checked)}
                  className="h-4 w-4 accent-[#2F7A4D] rounded"
                />
                <div>
                  <div className="text-xs font-bold text-[#143326]">
                    Custom Irrigation Zone Package
                  </div>
                  <div className="text-[11px] text-[#536159]">
                    Rotary sprinkler / micro-drip coverage
                  </div>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Right Step 3: Estimate Generation Block */}
        <div className="lg:col-span-5 bg-[#143326] text-white p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div className="flex items-center gap-2.5">
              <span className="h-7 w-7 rounded-full bg-[#D4A253] text-[#143326] text-xs font-bold inline-flex items-center justify-center">
                3
              </span>
              <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                Step 3: Estimate Generation
              </h3>
            </div>

            <p className="text-sm text-[#EFECE4]/85 leading-relaxed">
              Your rough material &amp; hand-laying estimation range is calculated below. Final
              pricing requires a precision laser site measurement.
            </p>

            {/* Dynamic Budget Bracket Display Box */}
            <div className="rounded-2xl bg-[#0C2118] border border-[#D4A253]/35 p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between text-xs uppercase tracking-wider text-[#D4A253] font-bold">
                <span className="inline-flex items-center gap-1.5">
                  <Calculator className="h-4 w-4" />
                  Estimated Budget Bracket
                </span>
                <span>Knightdale / East Wake</span>
              </div>

              <div className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                {formatCurrency(calculation.low)}{' '}
                <span className="text-[#D4A253] font-normal">–</span>{' '}
                {formatCurrency(calculation.high)}
              </div>

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/10 text-xs">
                <div>
                  <span className="text-[#EFECE4]/60 block">Turf Selection</span>
                  <span className="font-semibold text-white">{selectedGrass.name}</span>
                </div>
                <div>
                  <span className="text-[#EFECE4]/60 block">Scope Size</span>
                  <span className="font-semibold text-white">
                    {calculation.safeSqFt.toLocaleString()} sq ft (~{calculation.pallets} pallets)
                  </span>
                </div>
              </div>

              {calculation.belowStandardThreshold && (
                <div className="flex items-start gap-2 rounded-xl bg-white/8 p-3 text-xs text-[#EFECE4]/85">
                  <Sparkles className="h-4 w-4 text-[#D4A253] shrink-0 mt-0.5" />
                  <span>
                    Reflects our $4,000 full-yard transformation project minimum including site prep,
                    delivery, and hand-rolled seam finishing.
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Actionable Triggers */}
          <div className="space-y-3">
            <a
              href={smsHref}
              className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-4 rounded-xl bg-[#D4A253] hover:bg-[#e0b266] text-[#0C2118] font-bold text-sm sm:text-base transition-colors shadow-lg shadow-black/25 text-center"
            >
              <MessageSquare className="h-5 w-5 shrink-0" />
              <span>Submit Measurements for Exact Quote Via Text</span>
            </a>

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EFECE4]/80 hover:text-white transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#58B378]" />
                    <span>Specs copied to clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy estimate specs</span>
                  </>
                )}
              </button>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4A253] hover:underline"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Or call {BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
