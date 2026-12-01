import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Phone, MessageSquare, MapPin } from 'lucide-react';
import { Logo } from './Logo';
import { BUSINESS_INFO, NAV_LINKS, buildSmsLink } from '../data/siteContent';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Track scroll depth for subtle header elevation
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll and listen for Escape key when mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const smsHref = buildSmsLink(
    'Hi Cesar Palma Landscaping, I would like a free sod/irrigation estimate in East Wake County.'
  );

  return (
    <>
      {/* Top local service utility bar */}
      <div className="hidden md:block bg-[#143326] text-[#EFECE4] text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 text-[#EFECE4]/90 min-w-0">
            <MapPin className="h-3.5 w-3.5 text-[#D4A253] shrink-0" />
            <span className="truncate">
              Serving Knightdale, Wendell, Zebulon, Rolesville &amp; East Wake County, NC
            </span>
          </div>
          <div className="flex items-center gap-5 shrink-0 font-medium">
            <span className="text-[#D4A253] whitespace-nowrap">
              {BUSINESS_INFO.minimumScope}
            </span>
            <span className="text-white/30">|</span>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="hover:text-[#D4A253] transition-colors whitespace-nowrap"
            >
              Direct &amp; FB Client Line: {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-200 border-b ${
          scrolled
            ? 'bg-[#F7F5F0]/95 backdrop-blur-md border-[#E2DDD1] shadow-md shadow-[#0C2118]/5'
            : 'bg-[#F7F5F0]/90 backdrop-blur-sm border-[#E2DDD1]/80'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="shrink-0 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F7A4D]"
            aria-label="Cesar Palma Landscaping Home"
          >
            <Logo variant="light" />
          </Link>

          {/* Desktop Single-Row Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center justify-center gap-1"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-150 ${
                    isActive
                      ? 'bg-[#143326] text-white shadow-sm'
                      : 'text-[#1C2420] hover:bg-[#EFECE4] hover:text-[#143326]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Action Buttons & Mobile Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={smsHref}
              className="hidden xl:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-semibold text-[#143326] bg-[#EFECE4] hover:bg-[#E2DDD1] border border-[#D8D2C5] whitespace-nowrap transition-colors"
            >
              <MessageSquare className="h-4 w-4 text-[#2F7A4D]" />
              <span>Text Estimate</span>
            </a>

            <a
              href={BUSINESS_INFO.phoneHref}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold text-white bg-[#2F7A4D] hover:bg-[#143326] whitespace-nowrap shadow-sm shadow-[#143326]/20 transition-colors"
            >
              <Phone className="h-4 w-4 text-[#D4A253]" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center h-11 w-11 rounded-xl border border-[#E2DDD1] bg-white text-[#143326] hover:bg-[#EFECE4] transition-colors"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="fixed top-20 inset-x-0 bottom-0 z-[60] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          {/* Backdrop */}
          <div
            className="fixed top-20 inset-x-0 bottom-0 bg-[#0C2118]/50 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />

          {/* Panel */}
          <div className="relative h-full bg-[#F7F5F0] border-t border-[#E2DDD1] overflow-y-auto px-4 py-6 pb-8 flex flex-col justify-between gap-6">
            <nav className="flex flex-col gap-1.5" aria-label="Mobile links">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-4 py-3.5 rounded-2xl text-base font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#143326] text-white'
                        : 'bg-white text-[#1C2420] border border-[#E2DDD1] hover:bg-[#EFECE4]'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <span className="text-xs opacity-70">→</span>
                </NavLink>
              ))}
            </nav>

            <div className="bg-[#143326] text-white rounded-2xl p-5 space-y-3">
              <p className="text-xs uppercase tracking-widest text-[#D4A253] font-bold">
                Knightdale &amp; East Wake County
              </p>
              <p className="text-sm text-[#EFECE4]/90">
                Direct &amp; FB Client Line: {BUSINESS_INFO.phoneDisplay}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#2F7A4D] hover:bg-[#3D9960] text-white font-semibold text-sm transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#D4A253]" />
                  <span>Tap to Call Now</span>
                </a>
                <a
                  href={smsHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white text-[#143326] hover:bg-[#EFECE4] font-semibold text-sm transition-colors"
                >
                  <MessageSquare className="h-4 w-4 text-[#2F7A4D]" />
                  <span>Send Text Message</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
