import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sun, Trees, Footprints, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { GrassComparisonSection } from '../components/GrassComparisonSection';

export function GrassGuidePage() {
  const [sunlight, setSunlight] = useState('mixed');
  const [traffic, setTraffic] = useState('moderate');

  const recommendWarmSeason = sunlight === 'full' && (traffic === 'heavy' || traffic === 'moderate');

  return (
    <div>
      <PageHero
        badge="Section 5 • NC Climate Transparency"
        title="North Carolina Climate Grass-Type Comparison"
        subtitle="Choosing between Cool-Season Tall Fescue and Warm-Season Bermuda or Zoysia makes all the difference in East Wake County's clay soil and summer heat."
        breadcrumbLabel="Grass Guide"
      />

      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <GrassComparisonSection />

          {/* Interactive Lot Advisor */}
          <div className="bg-white border border-[#E2DDD1] rounded-3xl p-6 sm:p-10 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#2F7A4D]">
                    Interactive Lot Advisor
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#143326]">
                    Which Turf Matches Your Knightdale Lot?
                  </h2>
                  <p className="text-sm sm:text-base text-[#536159]">
                    Select your property&apos;s sunlight exposure and yard activity level for an
                    immediate agronomic recommendation.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-[#536159] flex items-center gap-1.5">
                      <Sun className="h-4 w-4 text-[#C47D3B]" />
                      Daily Direct Sunlight
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {[
                        { id: 'shade', label: 'Heavy Tree Canopy (<4 hrs sun)' },
                        { id: 'mixed', label: 'Partial Sun / Shade (4–6 hrs)' },
                        { id: 'full', label: 'Unfiltered Full Sun (6+ hrs)' },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setSunlight(opt.id)}
                          className={`px-4 py-3 rounded-xl border text-left text-xs font-semibold transition-all ${
                            sunlight === opt.id
                              ? 'border-[#2F7A4D] bg-[#2F7A4D]/10 text-[#143326] ring-1 ring-[#2F7A4D]'
                              : 'border-[#E2DDD1] bg-[#F7F5F0] text-[#1C2420] hover:bg-[#EFECE4]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-[#536159] flex items-center gap-1.5">
                      <Footprints className="h-4 w-4 text-[#2F7A4D]" />
                      Foot Traffic &amp; Pets
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {[
                        { id: 'moderate', label: 'Normal Family Yard / Curb Appeal' },
                        { id: 'heavy', label: 'Active Kids, Dogs & Heavy Foot Traffic' },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setTraffic(opt.id)}
                          className={`px-4 py-3 rounded-xl border text-left text-xs font-semibold transition-all ${
                            traffic === opt.id
                              ? 'border-[#2F7A4D] bg-[#2F7A4D]/10 text-[#143326] ring-1 ring-[#2F7A4D]'
                              : 'border-[#E2DDD1] bg-[#F7F5F0] text-[#1C2420] hover:bg-[#EFECE4]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Recommendation Output Card */}
              <div className="lg:col-span-5 bg-[#143326] text-white rounded-2xl p-6 sm:p-8 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D4A253]">
                  <Trees className="h-4 w-4" />
                  Recommended Turf Match
                </div>
                <h3 className="font-display text-2xl font-bold">
                  {recommendWarmSeason
                    ? 'Warm-Season Bermuda or Zoysia'
                    : 'Premium Tall Fescue (Cool-Season)'}
                </h3>
                <p className="text-sm text-[#EFECE4]/85 leading-relaxed">
                  {recommendWarmSeason
                    ? 'With 6+ hours of unfiltered NC sun, Bermuda or Zoysia builds an ultra-dense, drought-tolerant carpet that thrives in 90°F+ summers and repairs quickly from heavy activity.'
                    : 'Because your lot has East Wake tree canopy shade or mixed sun, Premium Tall Fescue will root reliably, stay green through Fall, Winter, and Spring, and pair best with calibrated irrigation.'}
                </p>
                <div className="pt-2 space-y-2 text-xs text-[#EFECE4]/80">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#58B378]" />
                    <span>
                      Prime Window:{' '}
                      {recommendWarmSeason ? 'April – June' : 'September – November'}
                    </span>
                  </div>
                </div>
                <div className="pt-2">
                  <Link
                    to="/estimator"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#D4A253] hover:bg-[#e0b266] text-[#0C2118] font-bold text-sm transition-colors"
                  >
                    <span>Price This Turf in Estimator</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
