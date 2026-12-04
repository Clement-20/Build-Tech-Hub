import React from 'react';
import { Home, Calculator, Sparkles, FileText, ShoppingBag, User } from 'lucide-react';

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
  onOpenAccount,
}) => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-slate-200 px-2 py-1.5 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] pb-[calc(env(safe-area-inset-bottom,0px)+6px)]">
      <div className="flex items-center justify-around">
        <button
          onClick={() => onSelectTab('catalog')}
          className={`flex flex-col items-center py-1 px-3 rounded-xl transition-all cursor-pointer ${
            activeTab === 'catalog'
              ? 'text-orange-600 font-bold'
              : 'text-slate-500 hover:text-slate-900 font-medium'
          }`}
        >
          <Home className={`w-5 h-5 ${activeTab === 'catalog' ? 'stroke-[2.5]' : ''}`} />
          <span className="text-[10px] mt-0.5">Catalog</span>
        </button>

        <button
          onClick={() => onSelectTab('calculator')}
          className={`flex flex-col items-center py-1 px-3 rounded-xl transition-all cursor-pointer ${
            activeTab === 'calculator'
              ? 'text-orange-600 font-bold'
              : 'text-slate-500 hover:text-slate-900 font-medium'
          }`}
        >
          <Calculator className={`w-5 h-5 ${activeTab === 'calculator' ? 'stroke-[2.5]' : ''}`} />
          <span className="text-[10px] mt-0.5">Estimator</span>
        </button>

        <button
          onClick={() => onSelectTab('ai')}
          className={`flex flex-col items-center py-1 px-3 rounded-xl transition-all cursor-pointer ${
            activeTab === 'ai'
              ? 'text-orange-600 font-bold'
              : 'text-slate-500 hover:text-slate-900 font-medium'
          }`}
        >
          <Sparkles className={`w-5 h-5 ${activeTab === 'ai' ? 'stroke-[2.5]' : ''}`} />
          <span className="text-[10px] mt-0.5">AI Takeoff</span>
        </button>

        <button
          onClick={() => onSelectTab('quotes')}
          className={`flex flex-col items-center py-1 px-3 rounded-xl transition-all cursor-pointer ${
            activeTab === 'quotes'
              ? 'text-orange-600 font-bold'
              : 'text-slate-500 hover:text-slate-900 font-medium'
          }`}
        >
          <FileText className={`w-5 h-5 ${activeTab === 'quotes' ? 'stroke-[2.5]' : ''}`} />
          <span className="text-[10px] mt-0.5">Quotes</span>
        </button>

        <button
          onClick={() => onSelectTab('cart')}
          className="flex flex-col items-center py-1 px-3 rounded-xl transition-all cursor-pointer text-slate-700 hover:text-slate-900 font-medium relative"
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-orange-500 text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">
                {cartCount > 9 ? '9+' : cartCount}
              </span>
            )}
          </div>
          <span className="text-[10px] mt-0.5 font-bold text-orange-600">Cart</span>
        </button>
      </div>
    </div>
  );
};
