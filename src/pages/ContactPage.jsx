import React, { useState } from 'react';
import {
  Phone,
  MessageSquare,
  MapPin,
  Clock,
  CheckCircle2,
  Copy,
  Check,
  ChevronDown,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { BUSINESS_INFO, buildSmsLink } from '../data/siteContent';

const FAQS = [
  {
    q: 'What project sizes does Cesar Palma Landscaping specialize in?',
    a: 'We specialize in $4,000+ full-yard sod transformations and integrated irrigation systems in Knightdale and East Wake County—including red clay excavation, drainage grading, and zero-seam hand rolling.',
  },
  {
    q: 'How fast can a full-yard sod installation be completed?',
    a: 'Most standard Knightdale residential transformations are excavated, graded, and hand-laid within 48 hours of pallet delivery once your precision laser measurement is scheduled.',
  },
  {
    q: 'Do you handle irrigation winterization and backflow compliance?',
    a: 'Yes. We provide pre-freeze compressed-air line blowouts every fall, plus spring re-pressurization, head calibration, and backflow compliance verification checks.',
  },
];

export function ContactPage() {
  const [name, setName] = useState('');
  const [town, setTown] = useState('Knightdale');
  const [service, setService] = useState('Full-Yard Sod Transformation ($4,000+)');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const composedMessage = `Hi Cesar Palma Landscaping! My name is ${name || '[Your Name]'} in ${town}, NC.\n• Service Needed: ${service}\n• Property Notes: ${notes || 'Requesting a precision laser site measurement & estimate.'}`;
  const smsHref = buildSmsLink(composedMessage);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(composedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div>
      <PageHero
        badge="Direct & FB Client Line"
        title="Schedule Your Precision Laser Site Measurement"
        subtitle="Zero middlemen or automated call centers. Reach Cesar Palma Landscaping directly by phone or text for fast Knightdale & East Wake estimates."
        breadcrumbLabel="Contact"
      />

      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Direct Contact Info */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#143326] text-white rounded-3xl p-6 sm:p-8 space-y-6 shadow-md">
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#D4A253]">
                    East Wake County Sod Authority
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold">
                    {BUSINESS_INFO.phoneDisplay}
                  </h2>
                  <p className="text-sm text-[#EFECE4]/80">
                    Direct &amp; FB Client Line — tap below to call or start a text thread with your
                    property address.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-[#2F7A4D] hover:bg-[#3D9960] text-white font-bold text-sm transition-colors"
                  >
                    <Phone className="h-4 w-4 text-[#D4A253]" />
                    <span>Tap to Call Now</span>
                  </a>
                  <a
                    href={smsHref}
                    className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-white hover:bg-[#EFECE4] text-[#143326] font-bold text-sm transition-colors"
                  >
                    <MessageSquare className="h-4 w-4 text-[#2F7A4D]" />
                    <span>Send Text Message</span>
                  </a>
                </div>

                <div className="space-y-3 pt-4 border-t border-white/15 text-sm text-[#EFECE4]/85">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 text-[#D4A253] shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold text-white">Primary Service Area</div>
                      <div>{BUSINESS_INFO.serviceAreas.join(' • ')}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="h-4 w-4 text-[#D4A253] shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold text-white">Field &amp; Estimate Hours</div>
                      <div>{BUSINESS_INFO.hours}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Text Estimate Composer */}
            <div className="lg:col-span-7 bg-white border border-[#E2DDD1] rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm space-y-6">
              <div className="space-y-2">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#143326]">
                  Compose Instant Text Estimate Request
                </h2>
                <p className="text-sm text-[#536159]">
                  Fill in your town and project scope below to pre-load a clean text message straight
                  to <strong className="text-[#143326]">{BUSINESS_INFO.phoneDisplay}</strong>.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#536159]">
                    Your Name
                  </span>
                  <input
                    type="text"
                    placeholder="e.g. Jordan Miller"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#D8D2C5] bg-[#F7F5F0] text-sm text-[#143326] focus:outline-none focus:ring-2 focus:ring-[#2F7A4D]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#536159]">
                    East Wake Town
                  </span>
                  <select
                    value={town}
                    onChange={(e) => setTown(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#D8D2C5] bg-[#F7F5F0] text-sm text-[#143326] focus:outline-none focus:ring-2 focus:ring-[#2F7A4D]"
                  >
                    {BUSINESS_INFO.serviceAreas.map((t) => (
                      <option key={t} value={t}>
                        {t}, NC
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#536159]">
                  Project Scope
                </span>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-[#D8D2C5] bg-[#F7F5F0] text-sm text-[#143326] focus:outline-none focus:ring-2 focus:ring-[#2F7A4D]"
                >
                  <option>Full-Yard Sod Transformation ($4,000+)</option>
                  <option>Clay Soil Excavation &amp; Re-Sod</option>
                  <option>Custom Irrigation System Installation</option>
                  <option>Irrigation Winterization / Spring Startup</option>
                  <option>Sod + Irrigation Combined Package</option>
                </select>
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#536159]">
                  Yard Details or Street Address (Optional)
                </span>
                <textarea
                  rows={3}
                  placeholder="Approx. yard size, shade/sun notes, or best days for an on-site laser measurement..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-[#D8D2C5] bg-[#F7F5F0] text-sm text-[#143326] focus:outline-none focus:ring-2 focus:ring-[#2F7A4D]"
                />
              </label>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <a
                  href={smsHref}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#2F7A4D] hover:bg-[#143326] text-white font-bold text-sm transition-colors"
                >
                  <MessageSquare className="h-4 w-4 text-[#D4A253]" />
                  <span>Open in Text Messages</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-[#D8D2C5] bg-[#F7F5F0] hover:bg-[#EFECE4] text-[#143326] font-semibold text-sm transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#2F7A4D]" />
                      <span>Message Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy Message</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="max-w-3xl mx-auto space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#143326] text-center">
              Common East Wake Client Questions
            </h2>
            <div className="space-y-3 pt-2">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="bg-white border border-[#E2DDD1] rounded-2xl overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#143326]"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-[#2F7A4D] shrink-0" />
                        <span>{item.q}</span>
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#536159] shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 pt-1 text-sm text-[#536159] leading-relaxed border-t border-[#EFECE4]">
                        {item.a}
                      </div>
                    )}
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
