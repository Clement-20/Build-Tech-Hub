import React, { useState } from 'react';
import { Check, ArrowUpRight } from 'lucide-react';
import { Product } from '../types';

interface CalculatorsProps {
  products: Product[];
  onAddToCart: (product: Product, quantity: number, note?: string) => void;
}

export const Calculators: React.FC<CalculatorsProps> = ({ products, onAddToCart }) => {
  const [activeTab, setActiveTab] = useState<'concrete' | 'framing' | 'roofing'>('concrete');
  const [addedSuccessMessage, setAddedSuccessMessage] = useState<string | null>(null);

  // Concrete state
  const [slabLength, setSlabLength] = useState<number>(30);
  const [slabWidth, setSlabWidth] = useState<number>(20);
  const [slabDepth, setSlabDepth] = useState<number>(4); // inches

  // Framing state
  const [wallLength, setWallLength] = useState<number>(60);
  const [wallHeight, setWallHeight] = useState<number>(9);
  const [studSpacing] = useState<16 | 24>(16);

  // Roofing state
  const [roofArea, setRoofArea] = useState<number>(1800);
  const [roofPitch] = useState<number>(1.05);

  // Concrete calculation outputs
  const cubicFeet = slabLength * slabWidth * (slabDepth / 12);
  const cubicYards = Number((cubicFeet / 27).toFixed(2));
  const bagsNeeded = Math.ceil(cubicYards * 22.5);
  const rebarBarsNeeded = Math.ceil(slabLength / 2 + slabWidth / 2);

  // Framing outputs
  const wallStuds = Math.ceil((wallLength * 12) / studSpacing) + Math.ceil(wallLength / 10) * 2 + 4;
  const wallArea = wallLength * wallHeight * 2;
  const drywallSheets = Math.ceil((wallArea / 32) * 1.1);

  // Roofing outputs
  const adjustedRoofArea = Math.ceil(roofArea * roofPitch);
  const roofingSquares = Number((adjustedRoofArea / 100).toFixed(1));
  const sheetsNeeded = Math.ceil(roofingSquares * 3);

  const handleAddConcreteToCart = () => {
    const cementProd =
      products.find((p) => p.id === 'prod-cement-dangote-50kg') ||
      products.find((p) => p.category === 'Cement & Concrete') ||
      products[2];
    const rebarProd =
      products.find((p) => p.id === 'prod-rebar-y16-12m') ||
      products.find((p) => p.category === 'Structural Steel') ||
      products[1];

    if (cementProd) {
      onAddToCart(cementProd, bagsNeeded, `Slab Estimate: ${slabLength}x${slabWidth}ft @ ${slabDepth}" depth`);
    }
    if (rebarProd && rebarBarsNeeded > 0) {
      onAddToCart(rebarProd, rebarBarsNeeded, `Y16 Rebar Mesh for ${slabLength}x${slabWidth}ft slab`);
    }

    setAddedSuccessMessage(`Added ${bagsNeeded} Dangote cement bags & ${rebarBarsNeeded} Y16 rebar lengths to order.`);
    setTimeout(() => setAddedSuccessMessage(null), 3200);
  };

  const handleAddFramingToCart = () => {
    const lumberProd =
      products.find((p) => p.id === 'prod-timber-hardwood-2x6') ||
      products.find((p) => p.category === 'Lumber & Framing') ||
      products[4];
    const drywallProd =
      products.find((p) => p.id === 'prod-drywall-typex-58') ||
      products.find((p) => p.category === 'Drywall & Insulation') ||
      products[5];

    if (lumberProd) {
      onAddToCart(lumberProd, wallStuds, `Wall Framing: ${wallLength}ft wall @ ${wallHeight}ft height`);
    }
    if (drywallProd) {
      onAddToCart(drywallProd, drywallSheets, `Wall Sheathing: ${drywallSheets} sheets`);
    }

    setAddedSuccessMessage(`Added ${wallStuds} hardwood studs & ${drywallSheets} drywall sheets to order.`);
    setTimeout(() => setAddedSuccessMessage(null), 3200);
  };

  const handleAddRoofingToCart = () => {
    const roofingProd =
      products.find((p) => p.id === 'prod-roofing-longspan-aluguard') ||
      products.find((p) => p.category === 'Roofing & Siding') ||
      products[6];

    if (roofingProd) {
      onAddToCart(roofingProd, sheetsNeeded, `Roof Area: ${adjustedRoofArea} sq ft (${roofingSquares} Squares)`);
    }

    setAddedSuccessMessage(`Added ${sheetsNeeded} longspan aluminum roofing sheets to order.`);
    setTimeout(() => setAddedSuccessMessage(null), 3200);
  };

  return (
    <section className="py-16 md:py-24">
      <div className="doppelrand-shell">
        <div className="doppelrand-core p-6 sm:p-10 lg:p-12">
          {/* Header & Segmented Mode Controls */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-black/[0.06]">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-medium text-stone-500">
                <span className="text-orange-600 font-semibold">02. Jobsite Engineering Tools</span>
                <span aria-hidden="true">·</span>
                <span>Parametric Structural Calculators</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-stone-950 tracking-tight font-display">
                Dimensional Material Takeoff Estimator
              </h2>
              <p className="text-sm text-stone-600 max-w-xl">
                Dial in your structural slab, wall framing, or roof footprint dimensions to compute required cement bags, rebar lengths, and sheets.
              </p>
            </div>

            {/* Functional Segmented Tab Bar */}
            <div className="flex bg-stone-100 p-1 rounded-full self-start shrink-0">
              <button
                type="button"
                onClick={() => setActiveTab('concrete')}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer whitespace-nowrap shrink-0 ${
                  activeTab === 'concrete'
                    ? 'bg-stone-950 text-white shadow-sm'
                    : 'text-stone-600 hover:text-stone-950'
                }`}
              >
                Concrete Slab
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('framing')}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer whitespace-nowrap shrink-0 ${
                  activeTab === 'framing'
                    ? 'bg-stone-950 text-white shadow-sm'
                    : 'text-stone-600 hover:text-stone-950'
                }`}
              >
                Wall Framing
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('roofing')}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer whitespace-nowrap shrink-0 ${
                  activeTab === 'roofing'
                    ? 'bg-stone-950 text-white shadow-sm'
                    : 'text-stone-600 hover:text-stone-950'
                }`}
              >
                Roofing Cladding
              </button>
            </div>
          </div>

          {/* Calculator Body */}
          <div className="pt-8">
            {/* CONCRETE TAB */}
            {activeTab === 'concrete' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Sliders */}
                <div className="lg:col-span-6 space-y-6">
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-xs font-medium text-stone-600 mb-2">
                        <span>Slab Length</span>
                        <span className="font-mono font-bold text-stone-950 tabular-nums">{slabLength} ft</span>
                      </div>
                      <input
                        type="range"
                        min="10"
                        max="100"
                        value={slabLength}
                        onChange={(e) => setSlabLength(Number(e.target.value))}
                        className="w-full accent-orange-600 cursor-pointer"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-medium text-stone-600 mb-2">
                        <span>Slab Width</span>
                        <span className="font-mono font-bold text-stone-950 tabular-nums">{slabWidth} ft</span>
                      </div>
                      <input
                        type="range"
                        min="10"
                        max="80"
                        value={slabWidth}
                        onChange={(e) => setSlabWidth(Number(e.target.value))}
                        className="w-full accent-orange-600 cursor-pointer"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-medium text-stone-600 mb-2">
                        <span>Pour Thickness / Depth</span>
                        <span className="font-mono font-bold text-stone-950 tabular-nums">{slabDepth} inches</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2.5">
                        {[4, 6, 8].map((depth) => (
                          <button
                            key={depth}
                            type="button"
                            onClick={() => setSlabDepth(depth)}
                            className={`py-2.5 px-3 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer whitespace-nowrap ${
                              slabDepth === depth
                                ? 'bg-stone-950 text-white'
                                : 'bg-stone-100 text-stone-600 hover:bg-stone-200/70'
                            }`}
                          >
                            {depth}&quot; ({depth === 4 ? 'Standard' : depth === 6 ? 'Heavy Load' : 'Raft Slab'})
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Output Summary Card */}
                <div className="lg:col-span-6 bg-stone-50/90 ring-1 ring-black/[0.05] rounded-3xl p-6 sm:p-8 space-y-6">
                  <div className="flex items-center justify-between text-xs text-stone-500">
                    <span className="font-semibold text-stone-900">Computed Material Takeoff</span>
                    <span className="font-mono tabular-nums">
                      {cubicYards} cu yd · {(slabLength * slabWidth).toLocaleString()} sq ft
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-white p-5 rounded-2xl ring-1 ring-black/[0.05] space-y-1">
                      <span className="text-xs text-stone-500 block">Portland Cement (50kg)</span>
                      <div className="text-2xl font-bold text-stone-950 font-mono tabular-nums">
                        {bagsNeeded} <span className="text-xs font-normal text-stone-500">bags</span>
                      </div>
                      <span className="text-[11px] text-stone-500 block">
                        Dangote Grade 42.5N · NIS 444-1
                      </span>
                    </div>

                    <div className="bg-white p-5 rounded-2xl ring-1 ring-black/[0.05] space-y-1">
                      <span className="text-xs text-stone-500 block">Y16 Deformed Rebar</span>
                      <div className="text-2xl font-bold text-stone-950 font-mono tabular-nums">
                        {rebarBarsNeeded} <span className="text-xs font-normal text-stone-500">lengths (12m)</span>
                      </div>
                      <span className="text-[11px] text-stone-500 block">
                        FeE 500 High-Yield Grid Mesh
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddConcreteToCart}
                    className="group w-full pl-6 pr-2 py-2 bg-orange-600 hover:bg-orange-500 active:scale-[0.98] text-white font-semibold text-xs sm:text-sm rounded-full transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] flex items-center justify-between cursor-pointer"
                  >
                    <span>Add Calculated Slab Materials to Order</span>
                    <span className="w-8 h-8 rounded-full bg-black/15 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="w-4 h-4 stroke-[1.75]" />
                    </span>
                  </button>

                  {addedSuccessMessage && (
                    <div className="px-4 py-3 bg-emerald-950 text-white text-xs rounded-2xl flex items-center gap-2.5 font-medium animate-spring-in">
                      <Check className="w-4 h-4 text-emerald-400 stroke-[2]" />
                      <span>{addedSuccessMessage}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* FRAMING TAB */}
            {activeTab === 'framing' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-6 space-y-6">
                  <div>
                    <div className="flex justify-between text-xs font-medium text-stone-600 mb-2">
                      <span>Linear Wall Length</span>
                      <span className="font-mono font-bold text-stone-950 tabular-nums">{wallLength} ft</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="150"
                      value={wallLength}
                      onChange={(e) => setWallLength(Number(e.target.value))}
                      className="w-full accent-orange-600 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-medium text-stone-600 mb-2">
                      <span>Ceiling Height</span>
                      <span className="font-mono font-bold text-stone-950 tabular-nums">{wallHeight} ft</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2.5">
                      {[8, 9, 10].map((h) => (
                        <button
                          key={h}
                          type="button"
                          onClick={() => setWallHeight(h)}
                          className={`py-2.5 px-3 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer whitespace-nowrap ${
                            wallHeight === h
                              ? 'bg-stone-950 text-white'
                              : 'bg-stone-100 text-stone-600 hover:bg-stone-200/70'
                          }`}
                        >
                          {h} ft Height
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 bg-stone-50/90 ring-1 ring-black/[0.05] rounded-3xl p-6 sm:p-8 space-y-6">
                  <div className="flex items-center justify-between text-xs text-stone-500">
                    <span className="font-semibold text-stone-900">Framing &amp; Sheathing Breakdown</span>
                    <span className="font-mono tabular-nums">{wallArea.toLocaleString()} sq ft surface</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-white p-5 rounded-2xl ring-1 ring-black/[0.05] space-y-1">
                      <span className="text-xs text-stone-500 block">2x6 Seasoned Hardwood</span>
                      <div className="text-2xl font-bold text-stone-950 font-mono tabular-nums">
                        {wallStuds} <span className="text-xs font-normal text-stone-500">pieces (12ft)</span>
                      </div>
                      <span className="text-[11px] text-stone-500 block">Kiln-Dried Anti-Termite</span>
                    </div>

                    <div className="bg-white p-5 rounded-2xl ring-1 ring-black/[0.05] space-y-1">
                      <span className="text-xs text-stone-500 block">Type X Gypsum Board</span>
                      <div className="text-2xl font-bold text-stone-950 font-mono tabular-nums">
                        {drywallSheets} <span className="text-xs font-normal text-stone-500">sheets (4x8ft)</span>
                      </div>
                      <span className="text-[11px] text-stone-500 block">5/8&quot; Fire-Rated Assembly</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddFramingToCart}
                    className="group w-full pl-6 pr-2 py-2 bg-orange-600 hover:bg-orange-500 active:scale-[0.98] text-white font-semibold text-xs sm:text-sm rounded-full transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] flex items-center justify-between cursor-pointer"
                  >
                    <span>Add Framing Timber &amp; Boards to Order</span>
                    <span className="w-8 h-8 rounded-full bg-black/15 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="w-4 h-4 stroke-[1.75]" />
                    </span>
                  </button>

                  {addedSuccessMessage && (
                    <div className="px-4 py-3 bg-emerald-950 text-white text-xs rounded-2xl flex items-center gap-2.5 font-medium animate-spring-in">
                      <Check className="w-4 h-4 text-emerald-400 stroke-[2]" />
                      <span>{addedSuccessMessage}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ROOFING TAB */}
            {activeTab === 'roofing' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-6 space-y-6">
                  <div>
                    <div className="flex justify-between text-xs font-medium text-stone-600 mb-2">
                      <span>Building Roof Footprint Area</span>
                      <span className="font-mono font-bold text-stone-950 tabular-nums">{roofArea.toLocaleString()} sq ft</span>
                    </div>
                    <input
                      type="range"
                      min="500"
                      max="5000"
                      step="50"
                      value={roofArea}
                      onChange={(e) => setRoofArea(Number(e.target.value))}
                      className="w-full accent-orange-600 cursor-pointer"
                    />
                  </div>
                </div>

                <div className="lg:col-span-6 bg-stone-50/90 ring-1 ring-black/[0.05] rounded-3xl p-6 sm:p-8 space-y-6">
                  <div className="flex items-center justify-between text-xs text-stone-500">
                    <span className="font-semibold text-stone-900">Roofing Cladding Takeoff</span>
                    <span className="font-mono tabular-nums">{adjustedRoofArea.toLocaleString()} sq ft pitched</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-white p-5 rounded-2xl ring-1 ring-black/[0.05] space-y-1">
                      <span className="text-xs text-stone-500 block">0.55mm Longspan Sheets</span>
                      <div className="text-2xl font-bold text-stone-950 font-mono tabular-nums">
                        {sheetsNeeded} <span className="text-xs font-normal text-stone-500">sheets (12ft)</span>
                      </div>
                      <span className="text-[11px] text-stone-500 block">Metcoppo PVDF Anti-Fade</span>
                    </div>

                    <div className="bg-white p-5 rounded-2xl ring-1 ring-black/[0.05] space-y-1">
                      <span className="text-xs text-stone-500 block">Total Roofing Squares</span>
                      <div className="text-2xl font-bold text-stone-950 font-mono tabular-nums">
                        {roofingSquares} <span className="text-xs font-normal text-stone-500">squares</span>
                      </div>
                      <span className="text-[11px] text-stone-500 block">Includes 5% pitch factor</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddRoofingToCart}
                    className="group w-full pl-6 pr-2 py-2 bg-orange-600 hover:bg-orange-500 active:scale-[0.98] text-white font-semibold text-xs sm:text-sm rounded-full transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] flex items-center justify-between cursor-pointer"
                  >
                    <span>Add Longspan Aluminum Sheets to Order</span>
                    <span className="w-8 h-8 rounded-full bg-black/15 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="w-4 h-4 stroke-[1.75]" />
                    </span>
                  </button>

                  {addedSuccessMessage && (
                    <div className="px-4 py-3 bg-emerald-950 text-white text-xs rounded-2xl flex items-center gap-2.5 font-medium animate-spring-in">
                      <Check className="w-4 h-4 text-emerald-400 stroke-[2]" />
                      <span>{addedSuccessMessage}</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
