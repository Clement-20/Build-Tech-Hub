import React from 'react';
import { Home, Calculator, Sparkles, FileText, ShoppingBag } from 'lucide-react';

interface MobileBottomNavProps {
  activeTab: 'catalog' | 'calculator' | 'ai' | 'quotes' | 'cart';
  onSelectTab: (tab: 'catalog' | 'calculator' | 'ai' | 'quotes' | 'cart') => void;
  cartCount: number;
  onOpenAccount: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  onSelectTab,
  cartCount,
}) => {
  return (
    <div className="md:hidden fixed bottom-3 left-4 right-4 z-40">
      <div className="bg-black/[0.06] ring-1 ring-black/[0.08] p-1 rounded-full backdrop-blur-2xl">
        <div className="bg-white/95 rounded-full px-2 py-1.5 flex items-center justify-around shadow-lg">
          <button
            type="button"
            onClick={() => onSelectTab('catalog')}
            className={`flex flex-col items-center py-1 px-3 rounded-full transition-colors cursor-pointer ${
              activeTab === 'catalog'
                ? 'text-stone-950 font-semibold'
                : 'text-stone-500 hover:text-stone-900 font-medium'
            }`}
          >
            <Home className="w-4 h-4 stroke-[1.5]" />
            <span className="text-[10px] mt-0.5">Catalog</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('calculator')}
            className={`flex flex-col items-center py-1 px-3 rounded-full transition-colors cursor-pointer ${
              activeTab === 'calculator'
                ? 'text-stone-950 font-semibold'
                : 'text-stone-500 hover:text-stone-900 font-medium'
            }`}
          >
            <Calculator className="w-4 h-4 stroke-[1.5]" />
            <span className="text-[10px] mt-0.5">Estimator</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('ai')}
            className={`flex flex-col items-center py-1 px-3 rounded-full transition-colors cursor-pointer ${
              activeTab === 'ai'
                ? 'text-stone-950 font-semibold'
                : 'text-stone-500 hover:text-stone-900 font-medium'
            }`}
          >
            <Sparkles className="w-4 h-4 stroke-[1.5]" />
            <span className="text-[10px] mt-0.5">Takeoff</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('quotes')}
            className={`flex flex-col items-center py-1 px-3 rounded-full transition-colors cursor-pointer ${
              activeTab === 'quotes'
                ? 'text-stone-950 font-semibold'
                : 'text-stone-500 hover:text-stone-900 font-medium'
            }`}
          >
            <FileText className="w-4 h-4 stroke-[1.5]" />
            <span className="text-[10px] mt-0.5">Quotes</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('cart')}
            className="flex flex-col items-center py-1 px-3 rounded-full transition-colors cursor-pointer text-orange-600 font-semibold relative"
          >
            <div className="relative">
              <ShoppingBag className="w-4 h-4 stroke-[1.75]" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-2.5 bg-stone-950 text-white font-mono text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center tabular-nums">
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </div>
            <span className="text-[10px] mt-0.5">Cart</span>
          </button>
        </div>
      </div>
    </div>
  );
};
