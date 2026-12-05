import React, { useState } from 'react';
import {
  X,
  Plus,
  Minus,
  FileText,
  Check,
  ShoppingBag,
  ArrowUpRight,
} from 'lucide-react';
import {
  CartItem,
  DeliveryMethod,
  SavedQuote,
  UserProfile,
  OrderHistoryItem,
} from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, qty: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onSaveQuote: (quote: SavedQuote) => void;
  zipCode: string;
  currentUser: UserProfile | null;
  onOrderCompleted?: (order: OrderHistoryItem) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onClearCart,
  onSaveQuote,
  currentUser,
  onOrderCompleted,
}) => {
  const defaultAddr =
    currentUser?.savedAddresses.find((a) => a.isDefault) ||
    currentUser?.savedAddresses[0];

  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('standard');
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout' | 'confirmation'>('cart');
  const [paymentMethod, setPaymentMethod] = useState<'credit_card' | 'invoice_net30' | 'wire_transfer'>('credit_card');
  const [quoteSavedToast, setQuoteSavedToast] = useState<boolean>(false);

  const [jobsiteName, setJobsiteName] = useState(defaultAddr?.label || 'Main Project Site');
  const [address, setAddress] = useState(defaultAddr?.street || 'Plot 14 Admiralty Way, Lekki Phase 1');
  const [city, setCity] = useState(defaultAddr?.city || 'Lagos');
  const [stateCode, setStateCode] = useState(defaultAddr?.state || 'Lagos State');
  const [contactName, setContactName] = useState(currentUser?.name || 'Site Manager');
  const [contactPhone, setContactPhone] = useState(currentUser?.phone || '0803 123 4567');
  const [poNumber] = useState(`PO-${Math.floor(1000 + Math.random() * 9000)}`);
  const [completedOrderId, setCompletedOrderId] = useState('');

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => {
    const applicableDiscountTier = item.product.bulkDiscount
      .slice()
      .reverse()
      .find((tier) => item.quantity >= tier.threshold);
    const discount = applicableDiscountTier ? applicableDiscountTier.discountPercent : 0;
    const itemPrice = item.product.price * (1 - discount / 100);
    return sum + itemPrice * item.quantity;
  }, 0);

  const rawSubtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const totalSavings = rawSubtotal - subtotal;

  const freightCosts: Record<DeliveryMethod, number> = {
    standard: subtotal > 1000000 ? 0 : 35000,
    flatbed_crane: 95000,
    express_pickup: 0,
    freight_semi: 150000,
  };

  const freightFee = freightCosts[deliveryMethod];
  const tax = Math.round(subtotal * 0.075);
  const grandTotal = subtotal + freightFee + tax;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const orderId = `BTH-${Math.floor(100000 + Math.random() * 900000)}`;
    setCompletedOrderId(orderId);

    const newOrder: OrderHistoryItem = {
      orderId,
      date: new Date().toISOString().split('T')[0],
      status: 'Dispatched',
      jobsiteName: jobsiteName || 'Jobsite Location',
      items: [...cartItems],
      subtotal,
      discountTotal: totalSavings,
      freightFee,
      tax,
      grandTotal,
      shippingAddress: {
        id: `addr-${Date.now()}`,
        label: jobsiteName,
        recipientName: contactName,
        recipientPhone: contactPhone,
        street: address,
        city,
        state: stateCode,
        zipCode: '100001',
        isDefault: false,
      },
      poNumber: poNumber || undefined,
      paymentMethod,
      trackingNumber: `TRK-VAN-${Math.floor(100000 + Math.random() * 900000)}`,
      estimatedDelivery: 'Within 24-48 Hours',
    };

    if (onOrderCompleted) {
      onOrderCompleted(newOrder);
    }

    setCheckoutStep('confirmation');
  };

  const handleSaveAsQuote = () => {
    const newQuote: SavedQuote = {
      id: `QUOTE-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toISOString().split('T')[0],
      title: `${jobsiteName || 'Jobsite'} Material Takeoff`,
      items: [...cartItems],
      subtotal,
      discountTotal: totalSavings,
      estimatedFreight: freightFee,
      grandTotal,
      status: 'Approved',
    };
    onSaveQuote(newQuote);
    setQuoteSavedToast(true);
    setTimeout(() => setQuoteSavedToast(false), 2600);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-stone-950/50 backdrop-blur-sm animate-spring-in">
      <div className="bg-[#F6F5F2] w-full max-w-lg h-full shadow-2xl flex flex-col justify-between overflow-hidden text-stone-950 border-l border-black/[0.08]">
        {/* Header */}
        <div className="px-6 py-5 border-b border-black/[0.06] flex items-center justify-between bg-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 text-orange-600 stroke-[1.75]" />
            <h2 className="font-display font-bold text-base text-stone-950">
              {checkoutStep === 'cart' && `Dispatch Order (${cartItems.length})`}
              {checkoutStep === 'checkout' && 'Jobsite Logistics & Payment'}
              {checkoutStep === 'confirmation' && 'Dispatch Scheduled'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 bg-stone-100 hover:bg-stone-200 rounded-full flex items-center justify-center text-stone-500 hover:text-stone-950 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4 stroke-[1.75]" />
          </button>
        </div>

        {/* STEP 1: CART ITEMS */}
        {checkoutStep === 'cart' && (
          <>
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {quoteSavedToast && (
                <div className="p-3.5 bg-emerald-950 text-white text-xs rounded-2xl flex items-center gap-2 font-medium animate-spring-in">
                  <Check className="w-4 h-4 text-emerald-400 stroke-[2]" />
                  <span>Formal quote saved to your Saved Quotes archive.</span>
                </div>
              )}

              {cartItems.length === 0 ? (
                <div className="py-20 text-center space-y-3">
                  <ShoppingBag className="w-10 h-10 text-stone-300 stroke-[1.25] mx-auto" />
                  <h3 className="font-display font-bold text-stone-800 text-base">Your dispatch cart is empty</h3>
                  <p className="text-xs text-stone-500 max-w-xs mx-auto">
                    Select structural steel, Portland cement, hardwood timber, or roofing sheets from the catalog.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-2.5 bg-stone-950 text-white font-semibold text-xs rounded-full cursor-pointer"
                  >
                    Return to Catalog
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {cartItems.map((item) => (
                    <div
                      key={item.product.id}
                      className="doppelrand-shell"
                    >
                      <div className="doppelrand-core p-3.5 flex items-center justify-between gap-3">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          referrerPolicy="no-referrer"
                          className="w-14 h-14 object-cover rounded-2xl bg-stone-100 shrink-0"
                        />

                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-xs text-stone-950 truncate">
                            {item.product.name}
                          </h4>
                          <div className="text-[11px] text-stone-500 font-mono tabular-nums">
                            ₦{item.product.price.toLocaleString()} / {item.product.unit}
                          </div>
                          {item.customNote && (
                            <div className="text-[10px] text-orange-600 truncate mt-0.5">
                              {item.customNote}
                            </div>
                          )}
                        </div>

                        <div className="flex flex-col items-end gap-1.5 shrink-0">
                          <span className="font-mono font-bold text-xs text-stone-950 tabular-nums">
                            ₦{(item.product.price * item.quantity).toLocaleString()}
                          </span>

                          <div className="flex items-center bg-stone-100 rounded-full p-0.5">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                              className="w-6 h-6 rounded-full flex items-center justify-center text-stone-600 hover:bg-white cursor-pointer"
                            >
                              <Minus className="w-3 h-3 stroke-[1.75]" />
                            </button>
                            <span className="px-2 text-xs font-semibold text-stone-950 font-mono tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                              className="w-6 h-6 rounded-full flex items-center justify-center text-stone-600 hover:bg-white cursor-pointer"
                            >
                              <Plus className="w-3 h-3 stroke-[1.75]" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Delivery Fleet Selection */}
                  <div className="pt-3">
                    <label className="block text-xs font-semibold text-stone-800 mb-2.5">
                      Offloading &amp; Fleet Dispatch Mode
                    </label>
                    <div className="space-y-2 text-xs">
                      {[
                        {
                          id: 'standard',
                          title: 'Standard Flatbed Truck',
                          desc: 'Delivered in 24–48 hrs. Offloaded by site crew.',
                          fee: subtotal > 1000000 ? 0 : 35000,
                        },
                        {
                          id: 'flatbed_crane',
                          title: 'Hydraulic Boom Crane Offloading',
                          desc: 'Crane offload directly to upper slab deck or yard.',
                          fee: 95000,
                        },
                        {
                          id: 'express_pickup',
                          title: 'Self Depot Loading (Ikeja / Lekki)',
                          desc: 'Staged for pickup within 2 hours at central depot.',
                          fee: 0,
                        },
                      ].map((m) => (
                        <div
                          key={m.id}
                          onClick={() => setDeliveryMethod(m.id as DeliveryMethod)}
                          className={`p-3.5 rounded-2xl flex items-center justify-between cursor-pointer transition-all ${
                            deliveryMethod === m.id
                              ? 'bg-stone-950 text-white'
                              : 'bg-white ring-1 ring-black/[0.06] text-stone-700 hover:bg-stone-100/70'
                          }`}
                        >
                          <div>
                            <span className="font-semibold block text-xs">{m.title}</span>
                            <span className={`text-[10px] ${deliveryMethod === m.id ? 'text-stone-300' : 'text-stone-500'}`}>
                              {m.desc}
                            </span>
                          </div>
                          <span className="font-mono font-bold text-xs tabular-nums">
                            {m.fee === 0 ? 'FREE' : `₦${m.fee.toLocaleString()}`}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Summary */}
            {cartItems.length > 0 && (
              <div className="p-5 border-t border-black/[0.06] bg-white space-y-4">
                <div className="space-y-1.5 text-xs text-stone-600">
                  <div className="flex justify-between">
                    <span>Net Materials Subtotal</span>
                    <span className="font-mono font-semibold text-stone-950 tabular-nums">
                      ₦{subtotal.toLocaleString()}
                    </span>
                  </div>
                  {totalSavings > 0 && (
                    <div className="flex justify-between text-emerald-700 font-semibold">
                      <span>Volume Tier Discount</span>
                      <span className="font-mono tabular-nums">-₦{totalSavings.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Fleet Logistics</span>
                    <span className="font-mono font-semibold text-stone-950 tabular-nums">
                      {freightFee === 0 ? 'FREE' : `₦${freightFee.toLocaleString()}`}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>VAT (7.5%)</span>
                    <span className="font-mono font-semibold text-stone-950 tabular-nums">
                      ₦{tax.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-stone-950 pt-2.5 border-t border-black/[0.06]">
                    <span>Total Payable</span>
                    <span className="font-mono text-orange-600 tabular-nums">
                      ₦{grandTotal.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleSaveAsQuote}
                    className="px-4 py-3 bg-stone-100 hover:bg-stone-200 text-stone-800 font-semibold text-xs rounded-full transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0"
                    title="Save formal quote"
                  >
                    <FileText className="w-3.5 h-3.5 stroke-[1.75]" />
                    <span>Save Quote</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCheckoutStep('checkout')}
                    className="group flex-1 pl-5 pr-2 py-2 bg-orange-600 hover:bg-orange-500 active:scale-[0.98] text-white font-semibold text-xs sm:text-sm rounded-full transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] flex items-center justify-between cursor-pointer"
                  >
                    <span>Proceed to Dispatch</span>
                    <span className="w-8 h-8 rounded-full bg-black/15 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="w-4 h-4 stroke-[1.75]" />
                    </span>
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        {/* STEP 2: CHECKOUT FORM */}
        {checkoutStep === 'checkout' && (
          <form onSubmit={handlePlaceOrder} className="flex-1 flex flex-col justify-between overflow-hidden">
            <div className="flex-1 overflow-y-auto p-5 space-y-5 text-xs">
              <button
                type="button"
                onClick={() => setCheckoutStep('cart')}
                className="text-stone-600 font-semibold hover:text-stone-950 cursor-pointer flex items-center gap-1"
              >
                ← Back to Order Summary
              </button>

              <div className="space-y-3.5">
                <h3 className="font-display font-bold text-sm text-stone-950">Jobsite Delivery Coordinates</h3>

                <div>
                  <label className="block font-medium text-stone-600 mb-1">Project / Site Designation</label>
                  <input
                    type="text"
                    required
                    value={jobsiteName}
                    onChange={(e) => setJobsiteName(e.target.value)}
                    placeholder="e.g. Lekki Phase 1 Commercial Plaza"
                    className="w-full px-4 py-2.5 bg-white ring-1 ring-black/[0.08] rounded-2xl text-stone-950 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-medium text-stone-600 mb-1">Street Address</label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Plot 14 Admiralty Way"
                    className="w-full px-4 py-2.5 bg-white ring-1 ring-black/[0.08] rounded-2xl text-stone-950 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-medium text-stone-600 mb-1">City</label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-4 py-2.5 bg-white ring-1 ring-black/[0.08] rounded-2xl text-stone-950 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-stone-600 mb-1">State</label>
                    <input
                      type="text"
                      required
                      value={stateCode}
                      onChange={(e) => setStateCode(e.target.value)}
                      className="w-full px-4 py-2.5 bg-white ring-1 ring-black/[0.08] rounded-2xl text-stone-950 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-medium text-stone-600 mb-1">Site Contact Person</label>
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      className="w-full px-4 py-2.5 bg-white ring-1 ring-black/[0.08] rounded-2xl text-stone-950 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-stone-600 mb-1">Phone Number</label>
                    <input
                      type="text"
                      required
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      className="w-full px-4 py-2.5 bg-white ring-1 ring-black/[0.08] rounded-2xl text-stone-950 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="space-y-2.5 pt-3 border-t border-black/[0.06]">
                <h3 className="font-display font-bold text-sm text-stone-950">Settlement Terms</h3>

                <div className="space-y-2">
                  <label
                    className={`p-3.5 rounded-2xl flex items-center gap-3 cursor-pointer transition-all ${
                      paymentMethod === 'credit_card'
                        ? 'bg-stone-950 text-white'
                        : 'bg-white ring-1 ring-black/[0.08] text-stone-800'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'credit_card'}
                      onChange={() => setPaymentMethod('credit_card')}
                      className="accent-orange-500"
                    />
                    <div>
                      <span className="font-semibold block">Instant Corporate Card / Bank Transfer</span>
                      <span className={`text-[10px] ${paymentMethod === 'credit_card' ? 'text-stone-300' : 'text-stone-500'}`}>
                        Immediate dispatch clearance
                      </span>
                    </div>
                  </label>

                  <label
                    className={`p-3.5 rounded-2xl flex items-center gap-3 cursor-pointer transition-all ${
                      paymentMethod === 'invoice_net30'
                        ? 'bg-stone-950 text-white'
                        : 'bg-white ring-1 ring-black/[0.08] text-stone-800'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'invoice_net30'}
                      onChange={() => setPaymentMethod('invoice_net30')}
                      className="accent-orange-500"
                    />
                    <div>
                      <span className="font-semibold block">Corporate Net-30 Trade Credit</span>
                      <span className={`text-[10px] ${paymentMethod === 'invoice_net30' ? 'text-stone-300' : 'text-stone-500'}`}>
                        Settle within 30 days of verified site offloading
                      </span>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Submit Bar */}
            <div className="p-5 border-t border-black/[0.06] bg-white space-y-3">
              <div className="flex justify-between text-sm font-bold text-stone-950">
                <span>Total Settlement</span>
                <span className="text-orange-600 font-mono tabular-nums">₦{grandTotal.toLocaleString()}</span>
              </div>

              <button
                type="submit"
                className="group w-full pl-6 pr-2 py-2 bg-orange-600 hover:bg-orange-500 active:scale-[0.98] text-white font-semibold text-xs sm:text-sm rounded-full transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] flex items-center justify-between cursor-pointer"
              >
                <span>Confirm &amp; Dispatch Materials</span>
                <span className="w-8 h-8 rounded-full bg-black/15 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="w-4 h-4 stroke-[1.75]" />
                </span>
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: ORDER CONFIRMATION */}
        {checkoutStep === 'confirmation' && (
          <div className="flex-1 p-6 sm:p-8 flex flex-col items-center justify-center text-center space-y-5">
            <div className="w-14 h-14 bg-emerald-950 text-emerald-400 rounded-full flex items-center justify-center">
              <Check className="w-6 h-6 stroke-[2]" />
            </div>

            <div className="space-y-1.5">
              <h3 className="text-xl font-bold text-stone-950 font-display">
                Order #{completedOrderId} Confirmed
              </h3>
              <p className="text-xs text-stone-600 max-w-xs mx-auto leading-relaxed">
                Our depot logistics team is staging your materials for dispatch.
              </p>
            </div>

            <div className="doppelrand-shell w-full">
              <div className="doppelrand-core p-4 text-xs text-left space-y-2">
                <div className="flex justify-between">
                  <span className="text-stone-500">Destination</span>
                  <strong className="text-stone-900">{jobsiteName}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Site Contact</span>
                  <span className="text-stone-800">{contactName} ({contactPhone})</span>
                </div>
                <div className="flex justify-between pt-1.5 border-t border-black/[0.06]">
                  <span className="text-stone-500">Total Billed</span>
                  <strong className="text-orange-600 font-mono tabular-nums">
                    ₦{grandTotal.toLocaleString()}
                  </strong>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onClearCart();
                setCheckoutStep('cart');
                onClose();
              }}
              className="w-full py-3 bg-stone-950 hover:bg-orange-600 text-white font-semibold text-xs rounded-full transition-colors cursor-pointer"
            >
              Return to Storefront
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
