import React, { useState } from 'react';
import { ArrowUpRight, Search, MapPin, ChevronDown } from 'lucide-react';

interface HeroBannerProps {
  onBrowseAll: () => void;
  onOpenCalculator: () => void;
  onOpenAiAssistant: () => void;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
  zipCode?: string;
  onChangeZipCode?: (zip: string) => void;
}

const POPULAR_LOCATIONS = [
  'Lagos (Ikeja / Mainland)',
  'Lagos (Lekki / Island)',
  'Abuja (FCT)',
  'Ibadan (Oyo)',
  'Port Harcourt (Rivers)',
  'Enugu',
  'Kano',
];

export const HeroBanner: React.FC<HeroBannerProps> = ({
  onBrowseAll,
  onOpenCalculator,
  onOpenAiAssistant,
  searchQuery = '',
  onSearchChange,
  zipCode = 'Lagos (Ikeja / Lekki)',
  onChangeZipCode,
}) => {
  const [showLocationMenu, setShowLocationMenu] = useState(false);

  return (
    <section className="py-12 md:py-20 animate-spring-in">
      {/* Editorial Split Grid (12 Columns, items-stretch) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        {/* Left Column: Architectural Typography & Procurement Search (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
          <div className="space-y-5">
            {/* Unboxed Eyebrow Metadata with Typographic Separators (Zero-Pill, Zero-Dots) */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-stone-500">
              <span className="text-orange-600 font-semibold">Direct Structural Supply</span>
              <span aria-hidden="true">·</span>
              <span>SONCAP &amp; NIS Certified</span>
              <span aria-hidden="true">·</span>
              <span>Flatbed Boom Crane Logistics</span>
            </div>

            {/* Balanced Display Headline */}
            <h1
              className="font-display font-bold text-stone-950 tracking-tight leading-[1.06]"
              style={{
                fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)',
                textWrap: 'balance',
              }}
            >
              Structural Building Materials, Engineered for Direct Site Dispatch.
            </h1>

            {/* Body Prose (65ch measure) */}
            <p className="text-base text-stone-600 leading-relaxed max-w-[62ch]">
              Source mill-certified structural steel rebar, Grade 42.5N Portland cement, kiln-dried hardwood timber, and longspan aluminum roofing at wholesale tier pricing—offloaded directly to your jobsite.
            </p>
          </div>

          {/* Double-Bezel Procurement Search & Delivery Hub Bar */}
          {onSearchChange && (
            <div className="doppelrand-shell">
              <div className="doppelrand-core p-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <div className="relative flex-1 flex items-center">
                  <Search className="w-4 h-4 text-stone-400 stroke-[1.5] absolute left-4 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search by material, grade, or spec (e.g., Y16 rebar, 42.5N cement, W8x18)..."
                    className="w-full pl-11 pr-8 py-3 bg-transparent text-sm text-stone-900 placeholder-stone-400 focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => onSearchChange('')}
                      className="absolute right-3 text-xs text-stone-400 hover:text-stone-800 px-1.5 py-0.5 cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>

                {/* Delivery Destination Dropdown */}
                {onChangeZipCode && (
                  <div className="relative shrink-0">
                    <button
                      type="button"
                      onClick={() => setShowLocationMenu(!showLocationMenu)}
                      className="w-full sm:w-auto flex items-center justify-between gap-2 px-4 py-3 bg-stone-100/80 hover:bg-stone-200/70 rounded-full text-xs font-medium text-stone-700 transition-colors duration-200 cursor-pointer whitespace-nowrap"
                    >
                      <MapPin className="w-3.5 h-3.5 text-orange-600 stroke-[1.5]" />
                      <span className="truncate max-w-[160px]">{zipCode}</span>
                      <ChevronDown className="w-3.5 h-3.5 text-stone-400 stroke-[1.5]" />
                    </button>

                    {showLocationMenu && (
                      <div className="absolute right-0 mt-2 w-60 doppelrand-shell z-50">
                        <div className="doppelrand-core p-2 space-y-0.5">
                          <div className="px-3 py-1.5 text-[11px] font-medium text-stone-400">
                            Dispatch Zone
                          </div>
                          {POPULAR_LOCATIONS.map((loc) => (
                            <button
                              key={loc}
                              type="button"
                              onClick={() => {
                                onChangeZipCode(loc);
                                setShowLocationMenu(false);
                              }}
                              className={`w-full text-left px-3 py-2 text-xs rounded-xl transition-colors cursor-pointer ${
                                zipCode === loc
                                  ? 'bg-orange-50 text-orange-700 font-semibold'
                                  : 'text-stone-700 hover:bg-stone-100 font-medium'
                              }`}
                            >
                              {loc}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Action Row with Button-in-Button Architecture & Spring Physics */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onBrowseAll}
              className="group inline-flex items-center gap-3.5 pl-6 pr-2 py-2 bg-orange-600 hover:bg-orange-500 active:scale-[0.98] text-white rounded-full text-sm font-semibold transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] shadow-[0_12px_24px_-8px_rgba(234,88,12,0.45)] cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Explore Material Catalog</span>
              <span className="w-8 h-8 rounded-full bg-black/15 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
                <ArrowUpRight className="w-4 h-4 stroke-[1.75]" />
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenCalculator}
              className="group inline-flex items-center gap-3 pl-5 pr-2 py-2 bg-white hover:bg-stone-50 active:scale-[0.98] text-stone-900 ring-1 ring-black/[0.08] rounded-full text-sm font-medium transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Slab &amp; Framing Estimator</span>
              <span className="w-8 h-8 rounded-full bg-stone-100 text-stone-700 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.5]" />
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenAiAssistant}
              className="px-4 py-2.5 text-sm font-medium text-stone-600 hover:text-stone-950 transition-colors cursor-pointer whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
            >
              Run AI Bill-of-Materials →
            </button>
          </div>
        </div>

        {/* Right Column: Double-Bezel Architectural Showcase Card (5 Cols) */}
        <div className="lg:col-span-5 flex">
          <div className="doppelrand-shell w-full flex">
            <div className="doppelrand-core relative w-full overflow-hidden flex flex-col justify-end min-h-[340px] lg:h-full">
              <img
                src="/src/assets/images/hero_architectural_materials_1796232677504.jpg"
                alt="BuildTech Central Structural Supply Yard with stacked steel I-beams and timber"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:scale-105"
              />
              {/* Measured Contrast Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none" />

              {/* Bottom Editorial Telemetry Overlay */}
              <div className="relative z-10 p-6 sm:p-7 text-white space-y-2">
                <div className="flex items-center gap-2 text-xs text-stone-300 font-medium">
                  <span>Ikeja &amp; Lekki Distribution Depots</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums text-orange-300">24–48h Crane Dispatch</span>
                </div>
                <p className="text-base sm:text-lg font-display font-semibold leading-snug text-white">
                  18,400+ tons of structural steel, cement, and seasoned hardwood stocked for immediate site offloading.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width 3-Column Quantitative Proof Bar Below Hero Split */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
        <div className="doppelrand-shell">
          <div className="doppelrand-core p-6 flex flex-col justify-between space-y-2">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-medium text-stone-500">Wholesale Bulk Tiers</span>
              <span className="font-mono text-sm font-semibold text-orange-600 tabular-nums">Up to 22% Off</span>
            </div>
            <p className="text-sm font-semibold text-stone-900">Automatic Volume Pricing</p>
            <p className="text-xs text-stone-500 leading-relaxed">
              Tiered contractor discounts applied automatically at 5+, 50+, and 200+ unit thresholds.
            </p>
          </div>
        </div>

        <div className="doppelrand-shell">
          <div className="doppelrand-core p-6 flex flex-col justify-between space-y-2">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-medium text-stone-500">Quality Assurance</span>
              <span className="font-mono text-sm font-semibold text-stone-900 tabular-nums">100% Mill-Tested</span>
            </div>
            <p className="text-sm font-semibold text-stone-900">SONCAP &amp; NIS ISO 9001</p>
            <p className="text-xs text-stone-500 leading-relaxed">
              Every structural beam, rebar bundle, and 42.5N cement batch ships with certified mill test documentation.
            </p>
          </div>
        </div>

        <div className="doppelrand-shell">
          <div className="doppelrand-core p-6 flex flex-col justify-between space-y-2">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-medium text-stone-500">Heavy Fleet Logistics</span>
              <span className="font-mono text-sm font-semibold text-stone-900 tabular-nums">₦0 Over ₦1M</span>
            </div>
            <p className="text-sm font-semibold text-stone-900">Flatbed &amp; Hydraulic Boom Crane</p>
            <p className="text-xs text-stone-500 leading-relaxed">
              Free standard flatbed delivery on orders above ₦1,000,000 or scheduled upper-floor crane offloading.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
