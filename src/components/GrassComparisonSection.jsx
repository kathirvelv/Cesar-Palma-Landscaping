import React from 'react';
import { Sun, CloudSun, Droplets, Calendar } from 'lucide-react';
import { GRASS_COMPARISON } from '../data/siteContent';

const METRIC_ICONS = [Calendar, Sun, CloudSun, Droplets];

export function GrassComparisonSection() {
  return (
    <div className="space-y-6">
      {/* Desktop & Tablet Precision Table */}
      <div className="hidden md:block overflow-hidden rounded-3xl border border-[#E2DDD1] bg-white shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#143326] text-white">
              <th className="py-5 px-6 text-xs font-bold uppercase tracking-wider w-1/4">
                Feature / Metric
              </th>
              <th className="py-5 px-6 text-base font-display font-bold w-[37.5%] border-l border-white/10">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#58B378]" />
                  <span>Premium Tall Fescue (Cool-Season)</span>
                </div>
              </th>
              <th className="py-5 px-6 text-base font-display font-bold w-[37.5%] border-l border-white/10">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#D4A253]" />
                  <span>Bermuda &amp; Zoysia (Warm-Season)</span>
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EFECE4]">
            {GRASS_COMPARISON.map((row, idx) => {
              const Icon = METRIC_ICONS[idx % METRIC_ICONS.length];
              return (
                <tr key={row.metric} className="hover:bg-[#F7F5F0]/70 transition-colors">
                  <td className="py-5 px-6 font-bold text-sm text-[#143326] align-top">
                    <div className="inline-flex items-center gap-2.5">
                      <Icon className="h-4 w-4 text-[#2F7A4D] shrink-0" />
                      <span>{row.metric}</span>
                    </div>
                  </td>
                  <td className="py-5 px-6 text-sm text-[#1C2420] border-l border-[#EFECE4] align-top leading-relaxed">
                    {row.fescue}
                  </td>
                  <td className="py-5 px-6 text-sm text-[#1C2420] border-l border-[#EFECE4] align-top leading-relaxed">
                    {row.bermuda}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked Comparison Cards */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {GRASS_COMPARISON.map((row, idx) => {
          const Icon = METRIC_ICONS[idx % METRIC_ICONS.length];
          return (
            <div
              key={row.metric}
              className="rounded-2xl border border-[#E2DDD1] bg-white p-5 space-y-3 shadow-xs"
            >
              <div className="inline-flex items-center gap-2 text-sm font-bold text-[#143326]">
                <Icon className="h-4 w-4 text-[#2F7A4D]" />
                <span>{row.metric}</span>
              </div>
              <div className="space-y-2.5 pt-2 border-t border-[#EFECE4]">
                <div className="rounded-xl bg-[#F7F5F0] p-3">
                  <div className="text-xs font-bold text-[#2F7A4D] uppercase tracking-wider">
                    Premium Tall Fescue (Cool-Season)
                  </div>
                  <p className="text-sm text-[#1C2420] mt-1">{row.fescue}</p>
                </div>
                <div className="rounded-xl bg-[#F7F5F0] p-3">
                  <div className="text-xs font-bold text-[#C47D3B] uppercase tracking-wider">
                    Bermuda &amp; Zoysia (Warm-Season)
                  </div>
                  <p className="text-sm text-[#1C2420] mt-1">{row.bermuda}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
