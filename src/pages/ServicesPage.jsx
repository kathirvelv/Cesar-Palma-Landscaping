import React from 'react';
import { Link } from 'react-router-dom';
import { Shovel, Ruler, Layers, Droplets, ArrowRight, Phone } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { IrrigationServicesSection } from '../components/IrrigationServicesSection';
import { BUSINESS_INFO } from '../data/siteContent';

const PROCESS_STEPS = [
  {
    step: '01',
    icon: Ruler,
    title: 'Laser Site Measurement & Soil Audit',
    description:
      'We inspect East Wake drainage slopes, clay compaction, and tree canopy shade before finalizing exact square footage and turf variety.',
  },
  {
    step: '02',
    icon: Shovel,
    title: 'Red Clay Excavation & Precision Grading',
    description:
      'Old weeds and uneven clay crust are excavated and laser-graded away from foundations so water never pools on your new lawn.',
  },
  {
    step: '03',
    icon: Layers,
    title: 'Hand-Laid Sod & Zero-Seam Rolling',
    description:
      'Fresh-cut farm pallets are staggered tightly by hand, edge-trimmed along beds and concrete, and weighted-rolled for immediate root-to-soil contact.',
  },
  {
    step: '04',
    icon: Droplets,
    title: 'Smart Irrigation Calibration',
    description:
      'Rotary heads and micro-drip zones are tuned to your exact turf schedule, backed by winterization blowouts and spring startup checks.',
  },
];

export function ServicesPage() {
  return (
    <div>
      <PageHero
        badge="Sod & Irrigation Craftsmanship"
        title="Full-Yard Turf Transformations & Precision Irrigation"
        subtitle="Built for Knightdale and East Wake County homeowners seeking $4,000+ turn-key lawn replacements and year-round irrigation asset care."
        breadcrumbLabel="Services"
      />

      {/* 4-Step Full-Yard Sod Process */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#2F7A4D]">
              Our 4-Stage Field Protocol
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#143326]">
              How We Deliver Seamless 48-Hour Lawns
            </h2>
            <p className="text-base text-[#536159]">
              Every full-yard installation follows a disciplined soil-first workflow so your sod
              establishes deep roots instead of drying out at the seams.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {PROCESS_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="bg-white border border-[#E2DDD1] rounded-3xl p-6 flex flex-col justify-between gap-5 shadow-xs"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="h-11 w-11 rounded-2xl bg-[#143326] text-[#D4A253] inline-flex items-center justify-center">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-display text-2xl font-bold text-[#E2DDD1]">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#143326]">{item.title}</h3>
                    <p className="text-sm text-[#536159] leading-relaxed">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Deep-Dive Irrigation & Winterization */}
      <section className="py-16 md:py-20 bg-[#EFECE4] border-y border-[#E2DDD1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#2F7A4D]">
              Section 4 • Irrigation &amp; Asset Protection
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#143326]">
              Deep-Dive Irrigation &amp; Winterization Services
            </h2>
          </div>

          <IrrigationServicesSection />

          <div className="bg-[#143326] text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h3 className="font-display text-2xl font-bold">
                Ready for a Precision Laser Site Measurement?
              </h3>
              <p className="text-sm text-[#EFECE4]/80">
                Get rough pricing instantly or call Cesar Palma directly for Knightdale &amp; East
                Wake scheduling.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/estimator"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#D4A253] hover:bg-[#e0b266] text-[#0C2118] font-bold text-sm transition-colors"
              >
                <span>Open Estimator</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#2F7A4D] hover:bg-[#3D9960] text-white font-bold text-sm transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
