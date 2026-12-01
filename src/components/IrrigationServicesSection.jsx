import React from 'react';
import { Droplets, ShieldCheck, CheckCircle2, Phone } from 'lucide-react';
import { IRRIGATION_SERVICES, BUSINESS_INFO } from '../data/siteContent';
import irrigationImg from '../assets/images/irrigation-system.jpg';

export function IrrigationServicesSection({ showImageHeader = true }) {
  return (
    <div className="space-y-8">
      {showImageHeader && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-[#143326] text-white rounded-3xl overflow-hidden border border-[#1b4433] shadow-lg">
          <div className="lg:col-span-6 p-6 sm:p-10 space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2F7A4D]/40 border border-[#58B378]/40 text-xs font-bold uppercase tracking-wider text-[#D4A253]">
              <Droplets className="h-3.5 w-3.5" />
              Year-Round Asset Maintenance Partner
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
              Engineered Irrigation Protecting Your New Turf Investment
            </h3>
            <p className="text-sm sm:text-base text-[#EFECE4]/85 leading-relaxed">
              Fresh sod fails quickly without balanced hydration. We design, trench, and maintain
              East Wake irrigation zones so every square foot receives exact moisture without
              runoff or winter pipe bursts.
            </p>
            <div className="pt-2">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#D4A253] hover:bg-[#e0b266] text-[#0C2118] font-bold text-sm transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span>Schedule Irrigation Walk-Through</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 h-64 sm:h-80 lg:h-full min-h-[280px]">
            <img
              src={irrigationImg}
              alt="Commercial rotary sprinkler misting over freshly installed North Carolina turf"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {IRRIGATION_SERVICES.map((service, idx) => {
          const Icon = idx === 0 ? Droplets : ShieldCheck;
          return (
            <article
              key={service.id}
              className="bg-white border border-[#E2DDD1] rounded-3xl p-6 sm:p-8 shadow-xs flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2F7A4D]">
                    <Icon className="h-4 w-4" />
                    {service.badge}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#143326]">{service.title}</h3>
                <p className="text-sm sm:text-base text-[#536159] leading-relaxed">
                  {service.description}
                </p>
              </div>

              <ul className="space-y-2.5 pt-4 border-t border-[#EFECE4]">
                {service.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#1C2420]">
                    <CheckCircle2 className="h-4 w-4 text-[#2F7A4D] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </div>
  );
}
