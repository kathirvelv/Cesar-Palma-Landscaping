import React from 'react';
import { CheckCircle2, Ruler, Truck, Sparkles } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { SquareFootageEstimator } from '../components/SquareFootageEstimator';

const INCLUDED_ITEMS = [
  {
    icon: Ruler,
    title: 'Precision Laser Site Measurement',
    text: 'Every text inquiry is followed by an exact on-site laser measurement across Knightdale & East Wake County.',
  },
  {
    icon: Truck,
    title: 'Fresh-Cut Farm Direct Pallets',
    text: 'Turf is harvested and delivered directly to your curb so roots stay cool, hydrated, and ready to knit.',
  },
  {
    icon: Sparkles,
    title: 'Hand-Rolled Zero-Seam Finish',
    text: 'Every piece is staggered, tightly butted, custom-trimmed around beds, and weighted-rolled for seamless edges.',
  },
];

export function EstimatorPage() {
  return (
    <div>
      <PageHero
        badge="Section 3 • Interactive Yard Calculator"
        title="Square-Footage & Full-Yard Budget Estimator"
        subtitle="Built for homeowners budgeting for $4,000+ full-yard turf transformations in Knightdale & East Wake County. Calculate your rough bracket and text it directly to our crew."
        breadcrumbLabel="Estimator"
      />

      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <SquareFootageEstimator />

          <div className="space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#143326]">
              What Is Included in Every Full-Yard Sod Package
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {INCLUDED_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="bg-white border border-[#E2DDD1] rounded-3xl p-6 space-y-3 shadow-xs"
                  >
                    <div className="h-10 w-10 rounded-xl bg-[#2F7A4D]/12 text-[#2F7A4D] inline-flex items-center justify-center">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#143326]">{item.title}</h3>
                    <p className="text-sm text-[#536159] leading-relaxed">{item.text}</p>
                    <div className="pt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2F7A4D]">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>Standard on $4,000+ Full-Yard Scopes</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
