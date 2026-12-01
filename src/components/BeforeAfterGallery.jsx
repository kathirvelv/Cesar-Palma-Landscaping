import React, { useState } from 'react';
import { MoveHorizontal, Layers, Columns2, LayoutGrid, CheckCircle2 } from 'lucide-react';
import beforeDirt from '../assets/images/before-dirt.jpg';
import afterFescue from '../assets/images/after-fescue.jpg';
import beforeClay from '../assets/images/before-clay.jpg';
import afterBermuda from '../assets/images/after-bermuda.jpg';
import beforeTrench from '../assets/images/before-trench.jpg';
import afterTrenchSod from '../assets/images/after-trench-sod.jpg';

const GALLERY_PROJECTS = [
  {
    id: 'full-yard',
    category: 'Full Yard Turf',
    scope: 'Full Yard Turf Transformation',
    layoutBadge: 'Side-by-Side Comparison',
    beforeLabel: 'Sparse, Weed-Heavy Dirt Patch',
    afterLabel: 'Vibrant, Seamless Fescue Carpet',
    caption: 'Completed in 48 hours in Knightdale. Hand-rolled edge alignment for zero seams.',
    location: 'Knightdale, NC',
    turfType: 'Premium Tall Fescue',
    beforeImg: beforeDirt,
    afterImg: afterFescue,
    defaultMode: 'slider',
  },
  {
    id: 'clay-excavation',
    category: 'Clay Excavation',
    scope: 'Clay Soil Excavation & Re-Sod',
    layoutBadge: 'Stacked Transformation',
    beforeLabel: 'Cracked NC Red Clay Ground',
    afterLabel: 'Dense, Deep-Rooted Warm-Season Bermuda',
    caption: 'Graded for perfect drainage. Boosted immediate property appraisal value.',
    location: 'East Wake County, NC',
    turfType: 'Warm-Season Bermuda',
    beforeImg: beforeClay,
    afterImg: afterBermuda,
    defaultMode: 'stacked',
  },
  {
    id: 'irrigation-repair',
    category: 'Irrigation & Repair',
    scope: 'Irrigation Trench & Sod Repair',
    layoutBadge: 'Grid & Overlay Reveal',
    beforeLabel: 'Open Trench Lines',
    afterLabel: 'Finished, Unblemished Lawn Hiding Active System',
    caption: 'Smart irrigation zone placement ensuring zero dry patches or overlapping waste.',
    location: 'Wendell / Knightdale Border',
    turfType: 'Multi-Zone Rotary + Turf Match',
    beforeImg: beforeTrench,
    afterImg: afterTrenchSod,
    defaultMode: 'side-by-side',
  },
];

function InteractiveCompareSlider({ beforeImg, afterImg, beforeLabel, afterLabel }) {
  const [position, setPosition] = useState(52);

  return (
    <div className="space-y-3">
      <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-[#143326] select-none border border-[#E2DDD1] shadow-sm">
        {/* After Image (Full background) */}
        <img
          src={afterImg}
          alt={afterLabel}
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />

        {/* Before Image (Clipped to slider position) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={beforeImg}
            alt={beforeLabel}
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />
        </div>

        {/* Labels */}
        <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#0C2118]/85 text-[#EFECE4] backdrop-blur-xs">
          Before
        </span>
        <span className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#2F7A4D]/90 text-white backdrop-blur-xs">
          After
        </span>

        {/* Divider line & handle */}
        <div
          className="absolute inset-y-0 z-10 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.6)] pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-[#143326] border-2 border-[#D4A253] text-white flex items-center justify-center shadow-lg">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>

        {/* Accessible Range Overlay */}
        <input
          type="range"
          min={5}
          max={95}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Drag to compare before and after lawn transformation"
          className="absolute inset-0 z-20 w-full h-full opacity-0 cursor-ew-resize"
        />
      </div>

      <div className="flex items-center justify-between gap-4 text-xs text-[#536159] px-1">
        <span className="truncate font-medium">Before: {beforeLabel}</span>
        <span className="truncate font-semibold text-[#2F7A4D] text-right">
          After: {afterLabel}
        </span>
      </div>
    </div>
  );
}

export function BeforeAfterGallery({ compact = false }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [viewMode, setViewMode] = useState('slider');

  const categories = ['All', 'Full Yard Turf', 'Clay Excavation', 'Irrigation & Repair'];

  const visibleProjects =
    activeCategory === 'All'
      ? GALLERY_PROJECTS
      : GALLERY_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="space-y-8">
      {/* Filter & View Mode Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-[#E2DDD1] rounded-2xl p-3 sm:p-4 shadow-xs">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                activeCategory === cat
                  ? 'bg-[#143326] text-white'
                  : 'bg-[#F7F5F0] text-[#1C2420] hover:bg-[#EFECE4]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5 self-start md:self-auto bg-[#F7F5F0] p-1 rounded-xl border border-[#E2DDD1]">
          <button
            type="button"
            onClick={() => setViewMode('slider')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              viewMode === 'slider'
                ? 'bg-white text-[#143326] shadow-xs'
                : 'text-[#536159] hover:text-[#143326]'
            }`}
          >
            <MoveHorizontal className="h-3.5 w-3.5" />
            <span>Slider</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('side-by-side')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              viewMode === 'side-by-side'
                ? 'bg-white text-[#143326] shadow-xs'
                : 'text-[#536159] hover:text-[#143326]'
            }`}
          >
            <Columns2 className="h-3.5 w-3.5" />
            <span>Side-by-Side</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('stacked')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              viewMode === 'stacked'
                ? 'bg-white text-[#143326] shadow-xs'
                : 'text-[#536159] hover:text-[#143326]'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>Stacked</span>
          </button>
        </div>
      </div>

      {/* Project Cards */}
      <div
        className={`grid gap-8 ${
          compact ? 'grid-cols-1 lg:grid-cols-3' : 'grid-cols-1'
        }`}
      >
        {visibleProjects.map((project) => (
          <article
            key={project.id}
            className="bg-white border border-[#E2DDD1] rounded-3xl p-5 sm:p-7 shadow-sm flex flex-col justify-between gap-5"
          >
            <div className="space-y-4">
              {/* Card Header */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2F7A4D]">
                    <LayoutGrid className="h-3.5 w-3.5" />
                    {project.layoutBadge}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#143326] mt-1">
                    {project.scope}
                  </h3>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#F7F5F0] text-[#143326] border border-[#E2DDD1]">
                    {project.location}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#2F7A4D]/10 text-[#2F7A4D]">
                    {project.turfType}
                  </span>
                </div>
              </div>

              {/* Visual Mode Renderer */}
              {viewMode === 'slider' && (
                <InteractiveCompareSlider
                  beforeImg={project.beforeImg}
                  afterImg={project.afterImg}
                  beforeLabel={project.beforeLabel}
                  afterLabel={project.afterLabel}
                />
              )}

              {viewMode === 'side-by-side' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#E2DDD1]">
                      <img
                        src={project.beforeImg}
                        alt={project.beforeLabel}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#0C2118]/85 text-white">
                        Before
                      </span>
                    </div>
                    <p className="text-xs font-medium text-[#536159]">{project.beforeLabel}</p>
                  </div>
                  <div className="space-y-2">
                    <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#2F7A4D]/40">
                      <img
                        src={project.afterImg}
                        alt={project.afterLabel}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#2F7A4D] text-white">
                        After
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-[#2F7A4D]">{project.afterLabel}</p>
                  </div>
                </div>
              )}

              {viewMode === 'stacked' && (
                <div className="space-y-4">
                  <div className="relative aspect-[21/9] rounded-2xl overflow-hidden border border-[#E2DDD1]">
                    <img
                      src={project.beforeImg}
                      alt={project.beforeLabel}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0C2118]/85 to-transparent p-4 flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#C47D3B] text-white">
                        Before
                      </span>
                      <span className="text-xs sm:text-sm font-medium text-white">
                        {project.beforeLabel}
                      </span>
                    </div>
                  </div>
                  <div className="relative aspect-[21/9] rounded-2xl overflow-hidden border border-[#2F7A4D]/40">
                    <img
                      src={project.afterImg}
                      alt={project.afterLabel}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0C2118]/85 to-transparent p-4 flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#2F7A4D] text-white">
                        After
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-white">
                        {project.afterLabel}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Caption & Value Metric */}
            <div className="pt-4 border-t border-[#EFECE4] flex items-start gap-2.5">
              <CheckCircle2 className="h-5 w-5 text-[#2F7A4D] shrink-0 mt-0.5" />
              <p className="text-sm sm:text-base font-medium text-[#1C2420] leading-relaxed">
                {project.caption}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
