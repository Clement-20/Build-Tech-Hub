import React, { useState } from 'react';
import { X, Plus, Minus, Check, ArrowUpRight, Layers } from 'lucide-react';
import { Product } from '../types';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, note?: string) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState<number>(1);
  const [jobNote, setJobNote] = useState<string>('');
  const [added, setAdded] = useState<boolean>(false);
  const [imgError, setImgError] = useState<boolean>(false);

  if (!product) return null;

  const applicableDiscountTier = product.bulkDiscount
    .slice()
    .reverse()
    .find((tier) => quantity >= tier.threshold);

  const discountPercent = applicableDiscountTier ? applicableDiscountTier.discountPercent : 0;
  const unitPriceAfterDiscount = product.price * (1 - discountPercent / 100);
  const totalPrice = unitPriceAfterDiscount * quantity;

  const handleAddToCart = () => {
    onAddToCart(product, quantity, jobNote);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/60 backdrop-blur-md animate-spring-in">
      <div className="doppelrand-shell max-w-3xl w-full max-h-[90dvh] overflow-y-auto">
        <div className="doppelrand-core relative p-6 sm:p-10 text-stone-950">
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-6 right-6 w-9 h-9 bg-stone-100 hover:bg-stone-200 rounded-full flex items-center justify-center text-stone-600 hover:text-stone-950 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4 stroke-[1.75]" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Left Column: Image & Certification */}
            <div className="md:col-span-5 space-y-4">
              <div className="w-full aspect-square bg-stone-100 rounded-3xl overflow-hidden ring-1 ring-black/[0.06]">
                {!imgError ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                    <Layers className="w-8 h-8 text-stone-400 stroke-[1.25] mb-2" />
                    <span className="text-xs text-stone-500">{product.category}</span>
                  </div>
                )}
              </div>

              <div className="p-4 bg-stone-50 rounded-2xl ring-1 ring-black/[0.05] text-xs space-y-1">
                <span className="font-semibold text-stone-900 block">Mill &amp; Regulatory Compliance</span>
                <p className="text-stone-600 font-mono text-[11px]">{product.certification}</p>
              </div>
            </div>

            {/* Right Column: Contiguous Purchase Module */}
            <div className="md:col-span-7 space-y-5">
              <div className="space-y-2 pr-8">
                {/* Unboxed Metadata */}
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-stone-500">
                  <span>{product.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-orange-600 font-semibold">{product.brand}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{product.rating} ★ ({product.reviewsCount})</span>
                </div>

                <h2 className="text-xl sm:text-2xl font-bold text-stone-950 leading-snug font-display">
                  {product.name}
                </h2>
              </div>

              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                {product.description}
              </p>

              {/* Specifications Grid */}
              <div className="bg-stone-50/90 rounded-2xl p-4 ring-1 ring-black/[0.05] space-y-2.5 text-xs">
                <h4 className="font-semibold text-stone-900 text-xs">
                  Technical Specifications
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(product.specifications).map(([k, v]) => (
                    <div key={k} className="text-[11px]">
                      <span className="text-stone-500 block">{k}</span>
                      <strong className="text-stone-900 font-mono tabular-nums">{v}</strong>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bulk Tier Pricing */}
              {product.bulkDiscount.length > 0 && (
                <div className="space-y-2 text-xs">
                  <span className="font-semibold text-stone-900 block">
                    Wholesale Volume Tiers
                  </span>
                  <div className="grid grid-cols-3 gap-2.5">
                    {product.bulkDiscount.map((tier, idx) => {
                      const isActive = quantity >= tier.threshold;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setQuantity(tier.threshold)}
                          className={`p-2.5 rounded-2xl text-left transition-all cursor-pointer ${
                            isActive
                              ? 'bg-stone-950 text-white'
                              : 'bg-stone-100/80 text-stone-700 hover:bg-stone-200/70'
                          }`}
                        >
                          <div className={`text-[10px] font-mono tabular-nums ${isActive ? 'text-stone-300' : 'text-stone-500'}`}>
                            {tier.threshold}+ units
                          </div>
                          <div className={`text-xs font-bold font-mono tabular-nums ${isActive ? 'text-orange-400' : 'text-orange-600'}`}>
                            Save {tier.discountPercent}%
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Jobsite Reference Note */}
              <div>
                <input
                  type="text"
                  value={jobNote}
                  onChange={(e) => setJobNote(e.target.value)}
                  placeholder="Optional site tag (e.g., Block B Ground Slab, East Wing Truss)..."
                  className="w-full px-4 py-2.5 bg-stone-100/70 ring-1 ring-black/[0.06] rounded-full text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-stone-950"
                />
              </div>

              {/* Price & Quantity Stepper */}
              <div className="p-5 bg-stone-50/90 rounded-3xl ring-1 ring-black/[0.06] space-y-4">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-[11px] text-stone-500 font-medium block">Net Unit Rate</span>
                    <div className="text-xl font-bold text-stone-950 font-mono tabular-nums">
                      ₦{unitPriceAfterDiscount.toLocaleString()}{' '}
                      <span className="text-xs text-stone-500 font-normal">/ {product.unit}</span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-[11px] text-stone-500 font-medium block">Line Total</span>
                    <div className="text-xl font-bold text-orange-600 font-mono tabular-nums">
                      ₦{totalPrice.toLocaleString()}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center bg-white ring-1 ring-black/[0.08] rounded-full p-1">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-8 h-8 rounded-full flex items-center justify-center text-stone-600 hover:bg-stone-100 cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5 stroke-[1.75]" />
                    </button>
                    <input
                      type="number"
                      min="1"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-14 text-center font-mono font-bold text-stone-950 focus:outline-none text-sm tabular-nums bg-transparent"
                    />
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="w-8 h-8 rounded-full flex items-center justify-center text-stone-600 hover:bg-stone-100 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5 stroke-[1.75]" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className={`group flex-1 pl-5 pr-2 py-2 rounded-full font-semibold text-xs sm:text-sm flex items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98] cursor-pointer ${
                      added
                        ? 'bg-emerald-800 text-white'
                        : 'bg-orange-600 hover:bg-orange-500 text-white'
                    }`}
                  >
                    <span>{added ? 'Added to Dispatch Cart' : 'Add to Dispatch Order'}</span>
                    <span className="w-8 h-8 rounded-full bg-black/15 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      {added ? (
                        <Check className="w-4 h-4 stroke-[2]" />
                      ) : (
                        <ArrowUpRight className="w-4 h-4 stroke-[1.75]" />
                      )}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
