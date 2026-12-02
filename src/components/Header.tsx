import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { Category, UserProfile } from '../types';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: Category;
  onCategoryChange: (category: Category) => void;
  cartCount: number;
  cartTotal: number;
  onOpenCart: () => void;
  onOpenQuotes: () => void;
  onOpenAccount: () => void;
  currentUser: UserProfile | null;
  onScrollToCalculators: () => void;
  onScrollToAiAssistant: () => void;
  onScrollToCatalog?: () => void;
  zipCode: string;
  onChangeZipCode: (zip: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  cartTotal,
  onOpenCart,
  onOpenQuotes,
  onOpenAccount,
  currentUser,
  onScrollToCalculators,
  onScrollToAiAssistant,
  onScrollToCatalog,
}) => {
  return (
    <div className="sticky top-4 z-40 px-4 sm:px-6 lg:px-8 pt-2">
      <div className="max-w-7xl mx-auto">
        {/* Double-Bezel Floating Island Shell */}
        <div className="bg-black/[0.04] ring-1 ring-black/[0.06] p-1.5 rounded-full backdrop-blur-2xl">
          <header className="bg-white/95 rounded-full px-6 py-3 flex items-center justify-between gap-8 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_12px_32px_-12px_rgba(17,19,21,0.08)]">
            {/* Zone 1: Single-line Brand Wordmark */}
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-xl font-bold tracking-tight text-stone-950 font-display whitespace-nowrap shrink-0 focus-visible:outline-none"
            >
              BuildTech
            </a>

            {/* Zone 2: 5 Concise Single-Line Navigation Links */}
            <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600">
              <button
                type="button"
                onClick={onScrollToCatalog}
                className="hover:text-stone-950 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer relative after:absolute after:left-0 after:-bottom-1 after:h-[1.5px] after:w-0 hover:after:w-full after:bg-stone-950 after:transition-all after:duration-300"
              >
                Catalog
              </button>
              <button
                type="button"
                onClick={onScrollToCalculators}
                className="hover:text-stone-950 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer relative after:absolute after:left-0 after:-bottom-1 after:h-[1.5px] after:w-0 hover:after:w-full after:bg-stone-950 after:transition-all after:duration-300"
              >
                Estimators
              </button>
              <button
                type="button"
                onClick={onScrollToAiAssistant}
                className="hover:text-stone-950 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer relative after:absolute after:left-0 after:-bottom-1 after:h-[1.5px] after:w-0 hover:after:w-full after:bg-stone-950 after:transition-all after:duration-300"
              >
                AI Takeoff
              </button>
              <button
                type="button"
                onClick={onOpenQuotes}
                className="hover:text-stone-950 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer relative after:absolute after:left-0 after:-bottom-1 after:h-[1.5px] after:w-0 hover:after:w-full after:bg-stone-950 after:transition-all after:duration-300"
              >
                Saved Quotes
              </button>
              <button
                type="button"
                onClick={onOpenAccount}
                className="hover:text-stone-950 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer relative after:absolute after:left-0 after:-bottom-1 after:h-[1.5px] after:w-0 hover:after:w-full after:bg-stone-950 after:transition-all after:duration-300"
              >
                {currentUser ? currentUser.name.split(' ')[0] : 'Prosper'}
              </button>
            </nav>

            {/* Zone 3: 1 Primary Action (Button-in-Button Cart Trigger) */}
            <div className="flex items-center shrink-0">
              <button
                type="button"
                onClick={onOpenCart}
                className="group inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 bg-stone-950 hover:bg-stone-900 active:scale-[0.98] text-white rounded-full text-xs font-semibold transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer whitespace-nowrap shrink-0"
              >
                <span className="font-mono tabular-nums tracking-tight">
                  {cartTotal > 0 ? `₦${cartTotal.toLocaleString()}` : 'Dispatch Cart'}
                </span>
                <span className="w-7 h-7 rounded-full bg-orange-500 text-white flex items-center justify-center font-mono text-[11px] font-bold tabular-nums transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:scale-105">
                  {cartCount > 0 ? cartCount : <ShoppingBag className="w-3.5 h-3.5 stroke-[1.75]" />}
                </span>
              </button>
            </div>
          </header>
        </div>
      </div>
    </div>
  );
};
