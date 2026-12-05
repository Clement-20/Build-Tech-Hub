import React from 'react';
import { X, FileText, ArrowUpRight } from 'lucide-react';
import { SavedQuote } from '../types';

interface SavedQuotesModalProps {
  isOpen: boolean;
  onClose: () => void;
  savedQuotes: SavedQuote[];
  onLoadQuoteToCart: (quote: SavedQuote) => void;
}

export const SavedQuotesModal: React.FC<SavedQuotesModalProps> = ({
  isOpen,
  onClose,
  savedQuotes,
  onLoadQuoteToCart,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/60 backdrop-blur-md animate-spring-in">
      <div className="doppelrand-shell max-w-2xl w-full max-h-[85dvh] overflow-y-auto">
        <div className="doppelrand-core relative p-6 sm:p-8 text-stone-950">
          {/* Header */}
          <div className="flex items-center justify-between pb-5 border-b border-black/[0.06]">
            <div>
              <h2 className="text-xl font-bold text-stone-950 font-display leading-none">
                Saved Project Quotes
              </h2>
              <p className="text-xs text-stone-500 mt-1.5">
                Formal bill-of-materials estimates and wholesale jobsite quotes
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 bg-stone-100 hover:bg-stone-200 rounded-full flex items-center justify-center text-stone-500 hover:text-stone-950 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4 stroke-[1.75]" />
            </button>
          </div>

          {/* Quotes list */}
          <div className="my-6 space-y-4">
            {savedQuotes.length === 0 ? (
              <div className="py-16 text-center text-stone-500 space-y-2">
                <FileText className="w-10 h-10 text-stone-300 stroke-[1.25] mx-auto" />
                <p className="text-sm font-bold text-stone-800 font-display">No saved quotes found</p>
                <p className="text-xs text-stone-500">
                  Save a quote from your dispatch cart to archive it here for future procurement.
                </p>
              </div>
            ) : (
              savedQuotes.map((quote) => (
                <div
                  key={quote.id}
                  className="p-5 bg-stone-50/90 rounded-3xl ring-1 ring-black/[0.06] space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-stone-500">
                        <span className="font-mono font-semibold text-orange-600 tabular-nums">
                          {quote.id}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{quote.createdAt}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-emerald-700 font-medium">{quote.status}</span>
                      </div>
                      <h3 className="text-base font-bold text-stone-950 font-display mt-1">
                        {quote.title}
                      </h3>
                    </div>

                    <div className="sm:text-right">
                      <span className="text-[11px] text-stone-500 block">Estimated Total</span>
                      <span className="text-lg font-bold text-stone-950 font-mono tabular-nums">
                        ₦{quote.grandTotal.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* Items summary */}
                  <div className="text-xs text-stone-700 bg-white px-4 py-2.5 rounded-2xl ring-1 ring-black/[0.05] divide-y divide-black/[0.05]">
                    {quote.items.map((item, i) => (
                      <div key={i} className="py-2 flex justify-between gap-4">
                        <span className="font-medium text-stone-900">
                          {item.quantity} × {item.product.name}
                        </span>
                        <span className="font-mono text-stone-600 tabular-nums shrink-0">
                          ₦{(item.product.price * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        onLoadQuoteToCart(quote);
                        onClose();
                      }}
                      className="group inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 bg-stone-950 hover:bg-orange-600 active:scale-[0.98] text-white font-semibold text-xs rounded-full transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer"
                    >
                      <span>Load Quote into Dispatch Cart</span>
                      <span className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.75]" />
                      </span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
