import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, MessageSquare } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { BeforeAfterGallery } from '../components/BeforeAfterGallery';
import { BUSINESS_INFO, buildSmsLink } from '../data/siteContent';

export function GalleryPage() {
  const smsHref = buildSmsLink(
    'Hi Cesar Palma Landscaping, I saw your Before & After transformations and would like a quote for my yard.'
  );

  return (
    <div>
      <PageHero
        badge="Visual Transformation Proof"
        title="Before & After Transformation Gallery"
        subtitle="Inspect full-yard Fescue carpets, NC red clay excavations, and seamless irrigation trench repairs across Knightdale & East Wake County."
        breadcrumbLabel="Before & After"
      />

      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <BeforeAfterGallery />

          {/* Bottom CTA */}
          <div className="bg-[#143326] text-white rounded-3xl p-6 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                Want Your Yard to Be Our Next 48-Hour Transformation?
              </h2>
              <p className="text-sm sm:text-base text-[#EFECE4]/85">
                Text photos of your current yard or estimate your square footage online for an
                immediate budget bracket.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#2F7A4D] hover:bg-[#3D9960] text-white font-bold text-sm transition-colors"
              >
                <Phone className="h-4 w-4 text-[#D4A253]" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <a
                href={smsHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-[#EFECE4] text-[#143326] font-bold text-sm transition-colors"
              >
                <MessageSquare className="h-4 w-4 text-[#2F7A4D]" />
                <span>Text Yard Photos</span>
              </a>
              <Link
                to="/estimator"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#D4A253] hover:bg-[#e0b266] text-[#0C2118] font-bold text-sm transition-colors"
              >
                <span>Open Estimator</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
