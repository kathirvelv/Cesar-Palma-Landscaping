import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageSquare, MapPin, Clock, CheckCircle2 } from 'lucide-react';
import { Logo } from './Logo';
import { BUSINESS_INFO, NAV_LINKS, buildSmsLink } from '../data/siteContent';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const smsHref = buildSmsLink(
    'Hi Cesar Palma Landscaping, I would like a free estimate for sod or irrigation in East Wake County.'
  );

  return (
    <>
      <footer className="bg-[#0C2118] text-[#EFECE4] border-t border-white/10">
        {/* Main Footer Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-5">
              <Logo variant="dark" />
              <p className="text-sm text-[#EFECE4]/80 leading-relaxed max-w-sm">
                Independent local specialists transforming Knightdale &amp; East Wake County properties
                with hand-laid Tall Fescue, Bermuda, and Zoysia turf plus precision irrigation systems.
              </p>
              <div className="flex flex-wrap gap-2">
                {BUSINESS_INFO.serviceAreas.map((town) => (
                  <span
                    key={town}
                    className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-white/8 text-[#EFECE4]/90 border border-white/10"
                  >
                    {town}, NC
                  </span>
                ))}
              </div>
            </div>

            {/* Navigation Column */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#D4A253] font-sans">
                Explore Pages
              </h3>
              <ul className="space-y-2.5 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-[#EFECE4]/80 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Core Services Column */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#D4A253] font-sans">
                Specialties
              </h3>
              <ul className="space-y-2.5 text-sm text-[#EFECE4]/80">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#58B378] shrink-0 mt-0.5" />
                  <span>Full-Yard Sod Transformations ($4,000+)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#58B378] shrink-0 mt-0.5" />
                  <span>NC Red Clay Excavation &amp; Grading</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#58B378] shrink-0 mt-0.5" />
                  <span>Custom Zone Irrigation &amp; Micro-Drip</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#58B378] shrink-0 mt-0.5" />
                  <span>Winterization &amp; Backflow Compliance</span>
                </li>
              </ul>
            </div>

            {/* Direct Contact Column */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#D4A253] font-sans">
                Direct Client Line
              </h3>
              <div className="space-y-3 text-sm">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="flex items-center gap-2.5 text-lg font-bold text-white hover:text-[#D4A253] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#D4A253] shrink-0" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <p className="flex items-start gap-2.5 text-[#EFECE4]/75">
                  <MapPin className="h-4 w-4 text-[#58B378] shrink-0 mt-0.5" />
                  <span>{BUSINESS_INFO.location}</span>
                </p>
                <p className="flex items-start gap-2.5 text-[#EFECE4]/75">
                  <Clock className="h-4 w-4 text-[#58B378] shrink-0 mt-0.5" />
                  <span>{BUSINESS_INFO.hours}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Section 7: Desktop Conversion Banner Bar */}
          <div className="mt-12 pt-8 border-t border-white/15">
            <div className="bg-[#143326] border border-white/15 rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row items-center justify-between gap-4 text-center lg:text-left">
              <div className="font-semibold text-white text-sm sm:text-base">
                {BUSINESS_INFO.name} — <span className="text-[#D4A253]">{BUSINESS_INFO.tagline}</span>
              </div>

              <div className="text-sm sm:text-base font-medium text-[#EFECE4]">
                <span className="font-bold text-white">{BUSINESS_INFO.phoneDisplay}</span>{' '}
                <span className="text-[#EFECE4]/75">(Direct &amp; FB Client Line)</span>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2F7A4D] hover:bg-[#3D9960] text-white text-sm font-semibold transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#D4A253]" />
                  <span>Tap to Call Now</span>
                </a>
                <a
                  href={smsHref}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#143326] hover:bg-[#EFECE4] text-sm font-semibold transition-colors"
                >
                  <MessageSquare className="h-4 w-4 text-[#2F7A4D]" />
                  <span>Send Text Message</span>
                </a>
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#EFECE4]/60">
              <p>© {CURRENT_YEAR} Cesar Palma Landscaping. All rights reserved.</p>
              <p>Knightdale &amp; East Wake County, North Carolina</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Persistent Mobile & Tablet Bottom Conversion Bar */}
      <div
        className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-[#0C2118]/95 backdrop-blur-md border-t border-white/15 px-3 py-2.5 shadow-2xl"
        role="region"
        aria-label="Quick Contact Actions"
      >
        <div className="max-w-xl mx-auto flex items-center justify-between gap-2">
          <div className="hidden sm:flex flex-col leading-tight min-w-0 pr-2">
            <span className="text-xs font-bold text-white truncate">Cesar Palma Landscaping</span>
            <span className="text-[11px] text-[#D4A253] truncate">{BUSINESS_INFO.phoneDisplay}</span>
          </div>
          <div className="grid grid-cols-2 gap-2 flex-1">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#2F7A4D] hover:bg-[#3D9960] text-white text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors"
            >
              <Phone className="h-4 w-4 text-[#D4A253] shrink-0" />
              <span>Tap to Call Now</span>
            </a>
            <a
              href={smsHref}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white hover:bg-[#EFECE4] text-[#143326] text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors"
            >
              <MessageSquare className="h-4 w-4 text-[#2F7A4D] shrink-0" />
              <span>Send Text Message</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
