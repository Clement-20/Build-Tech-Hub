import React, { useState } from 'react';
import { Plus, Minus, Check, ArrowUpRight, Layers } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, quantity: number) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onQuickView,
}) => {
  const [qty, setQty] = useState<number>(1);
  const [justAdded, setJustAdded] = useState<boolean>(false);
  const [imgError, setImgError] = useState<boolean>(false);

  const maxDiscount = Math.max(...product.bulkDiscount.map((b) => b.discountPercent), 0);
  const specSummary = Object.values(product.specifications).slice(0, 2).join(' · ');

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, qty);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  const handleIncrement = (e: React.MouseEvent) => {
    e.stopPropagation();
    setQty((prev) => prev + 1);
  };

  const handleDecrement = (e: React.MouseEvent) => {
    e.stopPropagation();
    setQty((prev) => Math.max(1, prev - 1));
  };

  return (
    <article
      onClick={() => onQuickView(product)}
      className="group doppelrand-shell transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 cursor-pointer flex flex-col justify-between"
    >
      <div className="doppelrand-core overflow-hidden flex-1 flex flex-col justify-between">
        {/* Product Image Container (4:3 Aspect Ratio, Neutral Surface) */}
        <div className="relative aspect-[4/3] w-full bg-stone-100 overflow-hidden">
          {!imgError ? (
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-stone-100 to-stone-200/80 p-6 text-center">
              <Layers className="w-7 h-7 text-stone-400 stroke-[1.25] mb-2" />
              <span className="text-xs font-medium text-stone-500 line-clamp-1">{product.category}</span>
            </div>
          )}

          {/* Maximum 1 subtle top-left text tag (No badge clusters) */}
          {maxDiscount > 0 && (
            <div className="absolute top-3 left-3">
              <span className="px-2.5 py-1 bg-white/90 backdrop-blur-md text-stone-900 text-[11px] font-mono font-semibold tabular-nums rounded-full">
                Bulk Tier -{maxDiscount}%
              </span>
            </div>
          )}
        </div>

        {/* Product Content Body */}
        <div className="p-5 flex-1 flex flex-col justify-between space-y-5">
          <div className="space-y-2">
            {/* Unboxed Metadata Row with Typographic Separators (Zero-Pill Discipline) */}
            <div className="flex items-center flex-wrap gap-1.5 text-[11px] text-stone-500 font-medium">
              <span className="uppercase tracking-wider text-stone-500">{product.category}</span>
              <span aria-hidden="true">·</span>
              <span className="text-stone-700 truncate max-w-[140px]">{product.brand}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums text-stone-700">{product.rating} ★</span>
            </div>

            {/* Product Title (16px SemiBold) */}
            <h3 className="text-base font-semibold text-stone-950 group-hover:text-orange-600 transition-colors duration-200 line-clamp-2 leading-snug font-display">
              {product.name}
            </h3>

            {/* Unboxed Engineering Specs Summary */}
            {specSummary && (
              <p className="text-xs text-stone-500 line-clamp-1 font-mono">
                {specSummary}
              </p>
            )}
          </div>

          {/* Pricing & Purchase Controls */}
          <div className="pt-4 border-t border-black/[0.06] space-y-3.5">
            <div className="flex items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-1">
                <span className="text-lg font-bold text-stone-950 font-mono tabular-nums">
                  ₦{product.price.toLocaleString()}
                </span>
                <span className="text-xs text-stone-500">/ {product.unit}</span>
              </div>
              <span className="text-[11px] text-stone-500 font-mono tabular-nums">
                {product.stockCount.toLocaleString()} in stock
              </span>
            </div>

            {/* Quantity Stepper + Button-in-Button Add CTA */}
            <div
              className="flex items-center gap-2"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center bg-stone-100/90 rounded-full p-0.5">
                <button
                  type="button"
                  onClick={handleDecrement}
                  className="w-7 h-7 rounded-full flex items-center justify-center text-stone-600 hover:bg-white hover:text-stone-950 transition-colors cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3 h-3 stroke-[1.75]" />
                </button>
                <span className="px-2.5 text-xs font-semibold text-stone-950 min-w-[28px] text-center font-mono tabular-nums">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={handleIncrement}
                  className="w-7 h-7 rounded-full flex items-center justify-center text-stone-600 hover:bg-white hover:text-stone-950 transition-colors cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3 h-3 stroke-[1.75]" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className={`group/btn flex-1 pl-4 pr-1.5 py-1.5 rounded-full font-semibold text-xs flex items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0 ${
                  justAdded
                    ? 'bg-emerald-700 text-white'
                    : 'bg-stone-950 hover:bg-orange-600 text-white'
                }`}
              >
                <span>{justAdded ? 'Added to Cart' : 'Add to Order'}</span>
                <span className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5">
                  {justAdded ? (
                    <Check className="w-3.5 h-3.5 stroke-[2]" />
                  ) : (
                    <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.75]" />
                  )}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};
