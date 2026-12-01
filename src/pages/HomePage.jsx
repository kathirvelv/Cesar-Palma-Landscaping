import React from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  MessageSquare,
  ArrowRight,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Ruler,
  Sparkles,
} from 'lucide-react';
import { HERO_CONTENT, BUSINESS_INFO, buildSmsLink } from '../data/siteContent';
import { BeforeAfterGallery } from '../components/BeforeAfterGallery';
import { SquareFootageEstimator } from '../components/SquareFootageEstimator';
import { IrrigationServicesSection } from '../components/IrrigationServicesSection';
import { GrassComparisonSection } from '../components/GrassComparisonSection';
import heroLawnImg from '../assets/images/hero-lawn.jpg';

export function HomePage() {
  const smsHref = buildSmsLink(
    'Hi Cesar Palma Landscaping, I would like a free sod/irrigation estimate for my property in Knightdale / East Wake.'
  );

  return (
    <div>
      {/* Section 1: Hero Banner (Above the Fold) */}
      <section className="relative bg-[#0C2118] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroLawnImg}
            alt="Thick hand-laid Tall Fescue lawn in Knightdale, North Carolina"
            className="w-full h-full object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0C2118] via-[#0C2118]/85 to-[#0C2118]/50" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Copy & Primary CTAs */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#143326]/90 border border-[#D4A253]/40 text-xs font-bold uppercase tracking-wider text-[#D4A253]">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span>{HERO_CONTENT.eyebrow}</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight leading-[1.1] text-white">
                {HERO_CONTENT.headline}
              </h1>

              <p className="text-base sm:text-xl text-[#EFECE4]/90 leading-relaxed max-w-2xl">
                {HERO_CONTENT.subheadline}
              </p>

              {/* CTA Interface Elements */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#2F7A4D] hover:bg-[#3D9960] text-white font-bold text-base shadow-lg shadow-black/30 transition-all whitespace-nowrap"
                >
                  <Phone className="h-5 w-5 text-[#D4A253]" />
                  <span>{HERO_CONTENT.primaryCta}</span>
                </a>

                <a
                  href={smsHref}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-white hover:bg-[#EFECE4] text-[#143326] font-bold text-base shadow-lg shadow-black/20 transition-all whitespace-nowrap"
                >
                  <MessageSquare className="h-5 w-5 text-[#2F7A4D]" />
                  <span>{HERO_CONTENT.secondaryCta}</span>
                </a>
              </div>

              {/* Localized Authority Trust Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/15">
                {HERO_CONTENT.trustMetrics.map((metric) => (
                  <div key={metric.label} className="space-y-0.5">
                    <div className="font-display text-2xl font-bold text-[#D4A253]">
                      {metric.value}
                    </div>
                    <div className="text-xs font-medium text-[#EFECE4]/80">{metric.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Authority Specification Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#143326]/92 backdrop-blur-md border border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#D4A253]">
                    East Wake Sod Authority
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#2F7A4D]/40 text-[#58B378] border border-[#58B378]/30">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Direct Local Crew
                  </span>
                </div>

                <h2 className="font-display text-2xl font-bold text-white leading-snug">
                  Why Knightdale Homeowners Trust Our Full-Yard Standard
                </h2>

                <ul className="space-y-3.5 text-sm text-[#EFECE4]/90">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[#D4A253] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">NC Red Clay Excavation:</strong> Laser-graded
                      sub-base eliminates standing water and drainage ruts.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[#D4A253] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">Hand-Rolled Seam Alignment:</strong> Tight
                      staggered sod joints rolled for instant, carpet-smooth curb appeal.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[#D4A253] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">Engineered Irrigation Pairing:</strong> Custom
                      zone mapping &amp; winterization protecting your investment year-round.
                    </span>
                  </li>
                </ul>

                <div className="pt-2">
                  <Link
                    to="/estimator"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#D4A253] hover:bg-[#e0b266] text-[#0C2118] font-bold text-sm transition-colors"
                  >
                    <Ruler className="h-4 w-4" />
                    <span>Calculate Your Yard Estimate</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Before & After Transformation Gallery */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#2F7A4D]">
                <Sparkles className="h-3.5 w-3.5" />
                Verified Local Scope Standards
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#143326] tracking-tight">
                Before &amp; After Transformation Gallery
              </h2>
              <p className="text-base text-[#536159] leading-relaxed">
                Drag any slider or switch between Side-by-Side and Stacked views to inspect how we
                turn compacted clay and bare dirt into seamless East Wake turf.
              </p>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#143326] text-[#143326] hover:bg-[#143326] hover:text-white text-sm font-semibold transition-colors self-start md:self-auto whitespace-nowrap"
            >
              <span>Explore Full Gallery</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <BeforeAfterGallery />
        </div>
      </section>

      {/* Section 3: Interactive Square-Footage Estimator */}
      <section id="estimator" className="py-16 md:py-24 bg-[#EFECE4] border-y border-[#E2DDD1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#2F7A4D]">
              Instant Project Scoping
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#143326] tracking-tight">
              Interactive Square-Footage Estimator
            </h2>
            <p className="text-base text-[#536159] leading-relaxed">
              Designed for Knightdale &amp; East Wake homeowners planning a $4,000+ full-yard sod
              and irrigation transformation.
            </p>
          </div>

          <SquareFootageEstimator />
        </div>
      </section>

      {/* Section 4: Deep-Dive Irrigation & Winterization Services */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#2F7A4D]">
                Long-Term Property Asset Care
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#143326] tracking-tight">
                Deep-Dive Irrigation &amp; Winterization Services
              </h2>
              <p className="text-base text-[#536159] leading-relaxed">
                From precision Knightdale zone mapping to pre-freeze blowouts and spring backflow
                compliance checks.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#143326] text-[#143326] hover:bg-[#143326] hover:text-white text-sm font-semibold transition-colors self-start md:self-auto whitespace-nowrap"
            >
              <span>View All Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <IrrigationServicesSection />
        </div>
      </section>

      {/* Section 5: North Carolina Climate Grass-Type Comparison */}
      <section className="py-16 md:py-24 bg-[#EFECE4] border-t border-[#E2DDD1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#2F7A4D]">
                Educational Turf Transparency
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#143326] tracking-tight">
                North Carolina Climate Grass-Type Comparison
              </h2>
              <p className="text-base text-[#536159] leading-relaxed">
                Selecting the right grass for your tree canopy and sun exposure protects your full-yard
                sod investment for years to come.
              </p>
            </div>
            <Link
              to="/grass-guide"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#143326] text-[#143326] hover:bg-[#143326] hover:text-white text-sm font-semibold transition-colors self-start md:self-auto whitespace-nowrap"
            >
              <span>Open Sun &amp; Shade Advisor</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <GrassComparisonSection />
        </div>
      </section>
    </div>
  );
}
