import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export function PageHero({ badge, title, subtitle, breadcrumbLabel }) {
  return (
    <section className="bg-[#143326] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#EFECE4]/70 mb-4">
          <Link to="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#D4A253]" />
          <span className="text-[#D4A253] font-semibold">{breadcrumbLabel}</span>
        </nav>

        <div className="max-w-3xl space-y-4">
          {badge && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#2F7A4D]/40 text-[#D4A253] border border-[#58B378]/35">
              {badge}
            </span>
          )}
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-base sm:text-lg text-[#EFECE4]/85 leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
