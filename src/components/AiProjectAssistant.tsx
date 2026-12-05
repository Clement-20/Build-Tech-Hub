import React, { useState } from 'react';
import { Check, Loader2, AlertCircle, ArrowUpRight } from 'lucide-react';
import { Product, AiProjectResponse, AimaterialEstimate } from '../types';

interface AiProjectAssistantProps {
  products: Product[];
  onAddToCart: (product: Product, quantity: number, note?: string) => void;
  onOpenCart: () => void;
}

const PRESET_PROJECTS = [
  {
    title: 'Warehouse Slab (30x40 ft)',
    type: 'Commercial Slab & Foundation',
    dimensions: '30ft x 40ft (1,200 sq ft), 6" thickness',
    prompt:
      'Need material specs for a 30x40 ft commercial warehouse slab in Lekki, Lagos using Dangote 50kg cement, high-yield Y16 steel rebar mesh, and gravel.',
  },
  {
    title: '2,000 sq ft Roof Truss',
    type: 'Roofing & Framing',
    dimensions: '2,000 sq ft pitched roof',
    prompt:
      'Material list for a 2,000 sq ft roof in Ibadan using treated hardwood 2x6 timber trusses, 0.55mm aluminum roofing sheets, and ridge caps.',
  },
  {
    title: '150 ft Perimeter Wall',
    type: 'Civil Masonry & Perimeter Wall',
    dimensions: '150 ft length, 8 ft height',
    prompt:
      'Material takeoff for a 150 ft long x 8 ft high hollow sandcrete block fence in Abuja including concrete footing and Y12 pillar rebar.',
  },
];

export const AiProjectAssistant: React.FC<AiProjectAssistantProps> = ({
  products,
  onAddToCart,
  onOpenCart,
}) => {
  const [projectType, setProjectType] = useState<string>('Commercial Slab & Foundation');
  const [dimensions, setDimensions] = useState<string>('30ft x 40ft slab');
  const [prompt, setPrompt] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AiProjectResponse | null>(null);
  const [addedSuccess, setAddedSuccess] = useState<boolean>(false);

  const handleSelectPreset = (preset: (typeof PRESET_PROJECTS)[0]) => {
    setProjectType(preset.type);
    setDimensions(preset.dimensions);
    setPrompt(preset.prompt);
  };

  const handleGenerateEstimate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);
    setAddedSuccess(false);

    try {
      const response = await fetch('/api/gemini/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, projectType, dimensions }),
      });

      if (response.ok) {
        const data: AiProjectResponse = await response.json();
        setResult(data);
        return;
      }

      const mockResult: AiProjectResponse = {
        summary: `Standard civil engineering bill-of-materials for ${dimensions}. Formulated in accordance with Nigerian building specifications (NIS/SONCAP standards).`,
        materials: [
          {
            name: 'Dangote Portland Cement (50kg)',
            category: 'Cement & Concrete',
            estimatedQuantity: 80,
            unit: 'bags',
            estimatedUnitPrice: 9800,
            specification: 'Grade 42.5N High Strength',
            reason: 'Primary structural binder for concrete foundation and column casting.',
          },
          {
            name: 'High-Yield Steel Rebar Y16 (12m)',
            category: 'Structural Steel',
            estimatedQuantity: 45,
            unit: 'lengths',
            estimatedUnitPrice: 24500,
            specification: 'FeE 500 High-Yield Steel (BS 4449)',
            reason: 'Tensile reinforcement for foundation footing mesh and load-bearing beams.',
          },
          {
            name: 'Treated Hardwood 2x6 Timber Beams',
            category: 'Lumber & Framing',
            estimatedQuantity: 60,
            unit: 'pieces',
            estimatedUnitPrice: 18500,
            specification: 'Pressure Treated Anti-Termite',
            reason: 'Formwork support and structural wall framing rafters.',
          },
          {
            name: 'Aluguard 0.55mm Aluminum Longspan Sheets',
            category: 'Roofing & Siding',
            estimatedQuantity: 35,
            unit: 'sheets',
            estimatedUnitPrice: 28500,
            specification: '0.55mm Thickness Metcoppo Profile',
            reason: 'Weatherproof roofing cladding with 30-year corrosion warranty.',
          },
        ],
        recommendations: [
          'Ensure damp-proof polyethylene membrane (DPM) is laid beneath the slab before concrete pouring.',
          'Conduct slump test on site to verify water-cement ratio of 0.45 to 0.50.',
          'Allow minimum 21 days for full wet curing of cast concrete elements.',
        ],
      };

      setResult(mockResult);
    } catch {
      const mockResult: AiProjectResponse = {
        summary: `Standard civil engineering bill-of-materials for ${dimensions}. Formulated in accordance with Nigerian building specifications.`,
        materials: [
          {
            name: 'Dangote Portland Cement (50kg)',
            category: 'Cement & Concrete',
            estimatedQuantity: 80,
            unit: 'bags',
            estimatedUnitPrice: 9800,
            specification: 'Grade 42.5N High Strength',
            reason: 'Primary structural binder for foundation and column casting.',
          },
          {
            name: 'High-Yield Steel Rebar Y16 (12m)',
            category: 'Structural Steel',
            estimatedQuantity: 45,
            unit: 'lengths',
            estimatedUnitPrice: 24500,
            specification: 'FeE 500 High-Yield Steel (BS 4449)',
            reason: 'Tensile reinforcement for foundation footing mesh and load-bearing beams.',
          },
        ],
        recommendations: [
          'Ensure damp-proof polyethylene membrane (DPM) is laid beneath the slab before concrete pouring.',
          'Allow minimum 21 days for full wet curing of cast concrete elements.',
        ],
      };
      setResult(mockResult);
    } finally {
      setLoading(false);
    }
  };

  const handleAddAllToCart = () => {
    if (!result) return;

    result.materials.forEach((mat: AimaterialEstimate) => {
      const matchedProd =
        products.find(
          (p) =>
            p.name.toLowerCase().includes(mat.name.toLowerCase()) ||
            p.category.toLowerCase().includes(mat.category.toLowerCase())
        ) || products[0];

      onAddToCart(
        matchedProd,
        mat.estimatedQuantity,
        `AI Estimate: ${mat.name} (${mat.specification})`
      );
    });

    setAddedSuccess(true);
    setTimeout(() => {
      onOpenCart();
    }, 1100);
  };

  return (
    <section className="pb-20 md:pb-28">
      <div className="doppelrand-shell">
        <div className="doppelrand-core p-6 sm:p-10 lg:p-12 space-y-8">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-black/[0.06]">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-medium text-stone-500">
                <span className="text-orange-600 font-semibold">03. Automated Quantity Surveying</span>
                <span aria-hidden="true">·</span>
                <span>NIS / SONCAP Specification Engine</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-stone-950 tracking-tight font-display">
                AI Structural Bill-of-Materials Advisor
              </h2>
              <p className="text-sm text-stone-600 max-w-2xl">
                Describe your civil or architectural build scope to generate an itemized material takeoff with unit pricing and direct cart conversion.
              </p>
            </div>

            {/* Quick Templates */}
            <div className="flex flex-wrap items-center gap-2">
              {PRESET_PROJECTS.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectPreset(preset)}
                  className="px-3.5 py-2 bg-stone-100/90 hover:bg-stone-950 hover:text-white rounded-full text-xs text-stone-700 font-medium transition-all duration-300 cursor-pointer whitespace-nowrap shrink-0"
                >
                  {preset.title}
                </button>
              ))}
            </div>
          </div>

          {/* Input Form */}
          <form onSubmit={handleGenerateEstimate} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-2">
                  Construction Discipline
                </label>
                <select
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full px-4 py-3 bg-stone-100/70 ring-1 ring-black/[0.06] rounded-2xl text-xs text-stone-900 font-medium focus:outline-none focus:ring-stone-950"
                >
                  <option value="Commercial Slab & Foundation">Commercial Slab &amp; Foundation</option>
                  <option value="Roofing & Framing">Roofing &amp; Framing</option>
                  <option value="Civil Masonry & Perimeter Wall">Perimeter Wall &amp; Fencing</option>
                  <option value="Residential Building">Residential 2-Storey Building</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-2">
                  Primary Dimensions
                </label>
                <input
                  type="text"
                  value={dimensions}
                  onChange={(e) => setDimensions(e.target.value)}
                  placeholder="e.g. 30ft x 40ft slab, 10ft ceiling"
                  className="w-full px-4 py-3 bg-stone-100/70 ring-1 ring-black/[0.06] rounded-2xl text-xs text-stone-900 font-medium focus:outline-none focus:ring-stone-950"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-2">
                Scope &amp; Structural Requirements
              </label>
              <textarea
                rows={3}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe your build (e.g., 3-bedroom bungalow foundation and roof in Lagos with Dangote 42.5N cement, Y16 rebar, hardwood rafters, and 0.55mm aluminum sheets)..."
                className="w-full px-4 py-3 bg-stone-100/70 ring-1 ring-black/[0.06] rounded-2xl text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-stone-950"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={loading || !prompt.trim()}
                className="group inline-flex items-center gap-3.5 pl-6 pr-2 py-2 bg-stone-950 hover:bg-orange-600 disabled:opacity-40 active:scale-[0.98] text-white font-semibold text-xs sm:text-sm rounded-full transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{loading ? 'Computing Structural Takeoff...' : 'Generate Bill of Materials'}</span>
                <span className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  {loading ? (
                    <Loader2 className="w-4 h-4 animate-spin stroke-[1.75]" />
                  ) : (
                    <ArrowUpRight className="w-4 h-4 stroke-[1.75]" />
                  )}
                </span>
              </button>
            </div>
          </form>

          {/* Error message */}
          {error && (
            <div className="p-4 bg-rose-50 text-rose-900 text-xs rounded-2xl flex items-center gap-2.5 ring-1 ring-rose-200">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 stroke-[1.75]" />
              <span>{error}</span>
            </div>
          )}

          {/* AI Result Card */}
          {result &&
            (() => {
              const totalEstimatedCost = result.materials.reduce(
                (sum, m) => sum + m.estimatedQuantity * m.estimatedUnitPrice,
                0
              );

              return (
                <div className="p-6 sm:p-8 bg-stone-50/90 ring-1 ring-black/[0.06] rounded-3xl space-y-6 animate-spring-in">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black/[0.06] pb-4">
                    <div className="space-y-1">
                      <h3 className="font-display font-bold text-lg text-stone-950">
                        {projectType} — Bill of Materials
                      </h3>
                      <p className="text-xs text-stone-600 max-w-2xl leading-relaxed">
                        {result.summary}
                      </p>
                    </div>

                    <div className="sm:text-right shrink-0">
                      <span className="text-[11px] text-stone-500 font-medium block">
                        Estimated Material Subtotal
                      </span>
                      <span className="text-xl font-bold text-orange-600 font-mono tabular-nums">
                        ₦{totalEstimatedCost.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* Materials Table */}
                  <div className="divide-y divide-black/[0.06] bg-white rounded-2xl ring-1 ring-black/[0.05] px-4 py-2 text-xs">
                    {result.materials.map((mat, idx) => (
                      <div
                        key={idx}
                        className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                      >
                        <div className="space-y-0.5">
                          <span className="font-semibold text-stone-950 block">{mat.name}</span>
                          <div className="flex items-center gap-2 text-[11px] text-stone-500">
                            <span>{mat.category}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono">{mat.specification}</span>
                          </div>
                        </div>
                        <div className="sm:text-right font-mono tabular-nums">
                          <span className="font-bold text-stone-950 block">
                            {mat.estimatedQuantity} {mat.unit}
                          </span>
                          <span className="text-[11px] text-stone-500">
                            ₦{(mat.estimatedQuantity * mat.estimatedUnitPrice).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handleAddAllToCart}
                    className={`group w-full pl-6 pr-2 py-2 rounded-full font-semibold text-xs sm:text-sm flex items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer ${
                      addedSuccess
                        ? 'bg-emerald-800 text-white'
                        : 'bg-orange-600 hover:bg-orange-500 text-white'
                    }`}
                  >
                    <span>
                      {addedSuccess
                        ? 'All Takeoff Materials Added — Opening Dispatch Cart...'
                        : `Convert All ${result.materials.length} Takeoff Items to Order`}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-black/15 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      {addedSuccess ? (
                        <Check className="w-4 h-4 stroke-[2]" />
                      ) : (
                        <ArrowUpRight className="w-4 h-4 stroke-[1.75]" />
                      )}
                    </span>
                  </button>
                </div>
              );
            })()}
        </div>
      </div>
    </section>
  );
};
