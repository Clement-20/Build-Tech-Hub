import React from 'react';
import { ArrowUpDown, RotateCcw, Check } from 'lucide-react';
import { Category, FilterOptions } from '../types';
import { BRANDS } from '../data/products';

interface FilterBarProps {
  filterOptions: FilterOptions;
  onFilterChange: (options: FilterOptions) => void;
  onResetFilters: () => void;
  totalResults: number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: Category;
  onCategoryChange: (cat: Category) => void;
}

const CATEGORIES: { label: string; value: Category }[] = [
  { label: 'All Materials', value: 'All' },
  { label: 'Structural Steel', value: 'Structural Steel' },
  { label: 'Cement & Concrete', value: 'Cement & Concrete' },
  { label: 'Timber & Lumber', value: 'Lumber & Framing' },
  { label: 'Roofing Sheets', value: 'Roofing & Siding' },
  { label: 'Drywall & POP', value: 'Drywall & Insulation' },
  { label: 'Electrical & Plumbing', value: 'Plumbing & Electrical' },
  { label: 'Fasteners', value: 'Fasteners & Hardware' },
  { label: 'Site Machinery', value: 'Heavy Equipment & Tools' },
];

export const FilterBar: React.FC<FilterBarProps> = ({
  filterOptions,
  onFilterChange,
  onResetFilters,
  totalResults,
  selectedCategory,
  onCategoryChange,
}) => {
  const isFiltered =
    selectedCategory !== 'All' ||
    filterOptions.brand !== 'All Brands' ||
    filterOptions.inStockOnly ||
    filterOptions.sortBy !== 'featured';

  return (
    <div className="doppelrand-shell my-8">
      <div className="doppelrand-core p-4 sm:p-5 space-y-4">
        {/* Interactive Category Segmented Control Bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.value;
            return (
              <button
                key={cat.value}
                type="button"
                onClick={() => onCategoryChange(cat.value)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer ${
                  isActive
                    ? 'bg-stone-950 text-white shadow-sm'
                    : 'bg-stone-100/80 text-stone-600 hover:bg-stone-200/70 hover:text-stone-950'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Hairline Divider & Secondary Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-3.5 border-t border-black/[0.06] text-xs">
          <div className="flex flex-wrap items-center gap-3">
            {/* Manufacturer / Brand Filter */}
            <div className="flex items-center gap-2 bg-stone-100/80 px-3.5 py-2 rounded-full">
              <span className="text-stone-500 font-medium">Producer:</span>
              <select
                value={filterOptions.brand}
                onChange={(e) =>
                  onFilterChange({ ...filterOptions, brand: e.target.value })
                }
                className="bg-transparent text-stone-900 font-semibold focus:outline-none cursor-pointer text-xs"
              >
                {BRANDS.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>

            {/* In-Stock Functional Toggle Button */}
            <button
              type="button"
              onClick={() =>
                onFilterChange({
                  ...filterOptions,
                  inStockOnly: !filterOptions.inStockOnly,
                })
              }
              className={`flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-medium transition-all duration-300 cursor-pointer whitespace-nowrap shrink-0 ${
                filterOptions.inStockOnly
                  ? 'bg-emerald-950 text-white'
                  : 'bg-stone-100/80 text-stone-600 hover:bg-stone-200/70 hover:text-stone-950'
              }`}
            >
              <span
                className={`w-3.5 h-3.5 rounded-full flex items-center justify-center ${
                  filterOptions.inStockOnly
                    ? 'bg-emerald-400 text-emerald-950'
                    : 'ring-1 ring-stone-400/60 bg-white'
                }`}
              >
                {filterOptions.inStockOnly && <Check className="w-2.5 h-2.5 stroke-[2.5]" />}
              </span>
              <span>Immediate Depot Stock</span>
            </button>
          </div>

          {/* Result Count & Sort Order */}
          <div className="flex items-center gap-4 ml-auto">
            <span className="text-stone-500 text-xs font-mono tabular-nums whitespace-nowrap">
              {totalResults} {totalResults === 1 ? 'specification' : 'specifications'}
            </span>

            <div className="flex items-center gap-1.5 bg-stone-100/80 px-3.5 py-2 rounded-full">
              <ArrowUpDown className="w-3.5 h-3.5 text-stone-400 stroke-[1.5]" />
              <select
                value={filterOptions.sortBy}
                onChange={(e) =>
                  onFilterChange({ ...filterOptions, sortBy: e.target.value as any })
                }
                className="bg-transparent text-stone-900 font-semibold focus:outline-none cursor-pointer text-xs"
              >
                <option value="featured">Featured Specs</option>
                <option value="price-asc">Unit Price: Low to High</option>
                <option value="price-desc">Unit Price: High to Low</option>
                <option value="rating">Contractor Rating</option>
                <option value="discount">Max Bulk Tier Discount</option>
              </select>
            </div>

            {isFiltered && (
              <button
                type="button"
                onClick={onResetFilters}
                className="flex items-center gap-1 text-stone-500 hover:text-orange-600 font-medium text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5 stroke-[1.5]" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
