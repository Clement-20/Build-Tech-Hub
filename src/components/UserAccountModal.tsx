import React, { useState } from 'react';
import {
  X,
  User,
  Package,
  MapPin,
  Plus,
  LogOut,
  RotateCcw,
  Printer,
  ArrowUpRight,
} from 'lucide-react';
import { UserProfile, UserAddress, OrderHistoryItem, CartItem } from '../types';

interface UserAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile | null;
  onLogin: (email: string) => void;
  onRegister: (userData: Omit<UserProfile, 'id' | 'savedAddresses' | 'orders' | 'net30CreditLimit' | 'creditUsed'>) => void;
  onLogout: () => void;
  onAddAddress: (address: Omit<UserAddress, 'id'>) => void;
  onDeleteAddress: (addressId: string) => void;
  onSetDefaultAddress: (addressId: string) => void;
  onReorder: (items: CartItem[]) => void;
}

export const UserAccountModal: React.FC<UserAccountModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onLogin,
  onRegister,
  onLogout,
  onAddAddress,
  onReorder,
}) => {
  const [activeTab, setActiveTab] = useState<'orders' | 'addresses' | 'profile'>('orders');
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  const [regName, setRegName] = useState('');
  const [regCompany, setRegCompany] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone] = useState('');
  const [regRole] = useState<'General Contractor' | 'Subcontractor' | 'Project Manager' | 'Procurement Lead'>('General Contractor');

  const [showAddAddress, setShowAddAddress] = useState(false);
  const [newAddrLabel, setNewAddrLabel] = useState('');
  const [newAddrName] = useState('');
  const [newAddrStreet, setNewAddrStreet] = useState('');
  const [newAddrCity, setNewAddrCity] = useState('');

  const [selectedInvoiceOrder, setSelectedInvoiceOrder] = useState<OrderHistoryItem | null>(null);

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail) return;
    onLogin(loginEmail);
  };

  const handleDemoLogin = () => {
    onLogin('alex@vanceconstruction.com');
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regEmail || !regCompany) return;
    onRegister({
      name: regName,
      companyName: regCompany,
      email: regEmail,
      phone: regPhone || '0803 123 4567',
      role: regRole,
      licenseNumber: 'RC-1092831 / SONCAP Certified',
    });
  };

  const handleCreateAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddrStreet || !newAddrCity) return;
    onAddAddress({
      label: newAddrLabel || 'New Jobsite Location',
      recipientName: newAddrName || (currentUser?.name || 'Site Manager'),
      recipientPhone: currentUser?.phone || '0803 123 4567',
      street: newAddrStreet,
      city: newAddrCity,
      state: 'Lagos State',
      zipCode: '100001',
      isDefault: false,
    });
    setShowAddAddress(false);
    setNewAddrLabel('');
    setNewAddrStreet('');
    setNewAddrCity('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/60 backdrop-blur-md animate-spring-in">
      <div className="doppelrand-shell max-w-3xl w-full max-h-[90dvh] flex flex-col overflow-hidden">
        <div className="doppelrand-core flex-1 flex flex-col overflow-hidden text-stone-950">
          {/* Header */}
          <div className="p-6 flex items-center justify-between border-b border-black/[0.06]">
            <div>
              <div className="flex items-center gap-2 text-xs text-stone-500 mb-1">
                <span>Contractor Trade Account</span>
                {currentUser && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-emerald-700 font-semibold">Net-30 Trade Credit Active</span>
                  </>
                )}
              </div>
              <h2 className="text-xl font-bold font-display leading-tight text-stone-950">
                {currentUser ? currentUser.companyName : 'Contractor Portal & Trade Access'}
              </h2>
              <p className="text-xs text-stone-500 mt-0.5">
                {currentUser
                  ? `${currentUser.name} · ${currentUser.role} · ${currentUser.email}`
                  : 'Sign in to manage dispatches, tax invoices, and jobsite coordinates'}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 bg-stone-100 hover:bg-stone-200 text-stone-500 hover:text-stone-950 rounded-full flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4 stroke-[1.75]" />
            </button>
          </div>

          {/* LOGGED OUT STATE */}
          {!currentUser ? (
            <div className="p-6 sm:p-8 overflow-y-auto flex-1 max-w-md mx-auto w-full">
              <div className="flex bg-stone-100 p-1 rounded-full mb-6">
                <button
                  type="button"
                  onClick={() => setAuthMode('login')}
                  className={`flex-1 py-2 text-xs font-semibold rounded-full transition-all cursor-pointer ${
                    authMode === 'login'
                      ? 'bg-stone-950 text-white shadow-sm'
                      : 'text-stone-600 hover:text-stone-950'
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => setAuthMode('register')}
                  className={`flex-1 py-2 text-xs font-semibold rounded-full transition-all cursor-pointer ${
                    authMode === 'register'
                      ? 'bg-stone-950 text-white shadow-sm'
                      : 'text-stone-600 hover:text-stone-950'
                  }`}
                >
                  Register Trade Account
                </button>
              </div>

              {authMode === 'login' ? (
                <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs">
                  <div>
                    <label className="block font-medium text-stone-700 mb-1.5">Corporate Email</label>
                    <input
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="alex@vanceconstruction.ng"
                      className="w-full px-4 py-3 bg-stone-100/70 ring-1 ring-black/[0.06] rounded-2xl text-stone-950 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-medium text-stone-700 mb-1.5">Password</label>
                    <input
                      type="password"
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full px-4 py-3 bg-stone-100/70 ring-1 ring-black/[0.06] rounded-2xl text-stone-950 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="group w-full pl-6 pr-2 py-2 bg-stone-950 hover:bg-orange-600 text-white font-semibold rounded-full flex items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer"
                  >
                    <span>Sign In to Trade Portal</span>
                    <span className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center">
                      <ArrowUpRight className="w-4 h-4 stroke-[1.75]" />
                    </span>
                  </button>

                  <div className="py-1 text-center">
                    <span className="text-[11px] text-stone-400">or</span>
                  </div>

                  <button
                    type="button"
                    onClick={handleDemoLogin}
                    className="w-full py-3 bg-stone-100 hover:bg-stone-200/80 text-stone-900 font-semibold text-xs rounded-full transition-colors cursor-pointer"
                  >
                    Access Demo Contractor Account (Alex Vance)
                  </button>
                </form>
              ) : (
                <form onSubmit={handleRegisterSubmit} className="space-y-4 text-xs">
                  <div>
                    <label className="block font-medium text-stone-700 mb-1.5">Full Name</label>
                    <input
                      type="text"
                      required
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      placeholder="Alex Vance"
                      className="w-full px-4 py-3 bg-stone-100/70 ring-1 ring-black/[0.06] rounded-2xl"
                    />
                  </div>

                  <div>
                    <label className="block font-medium text-stone-700 mb-1.5">Company / Engineering Firm</label>
                    <input
                      type="text"
                      required
                      value={regCompany}
                      onChange={(e) => setRegCompany(e.target.value)}
                      placeholder="Vance Infrastructure Ltd"
                      className="w-full px-4 py-3 bg-stone-100/70 ring-1 ring-black/[0.06] rounded-2xl"
                    />
                  </div>

                  <div>
                    <label className="block font-medium text-stone-700 mb-1.5">Work Email</label>
                    <input
                      type="email"
                      required
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      placeholder="alex@vanceconstruction.ng"
                      className="w-full px-4 py-3 bg-stone-100/70 ring-1 ring-black/[0.06] rounded-2xl"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-orange-600 hover:bg-orange-500 text-white font-semibold rounded-full cursor-pointer mt-2"
                  >
                    Create Trade Account
                  </button>
                </form>
              )}
            </div>
          ) : (
            /* LOGGED IN DASHBOARD */
            <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
              {/* Left Nav */}
              <div className="w-full md:w-56 bg-stone-50/80 border-b md:border-b-0 md:border-r border-black/[0.06] p-4 flex md:flex-col justify-between gap-2">
                <div className="flex md:flex-col gap-1.5 overflow-x-auto">
                  <button
                    type="button"
                    onClick={() => setActiveTab('orders')}
                    className={`px-4 py-2.5 rounded-full font-semibold text-xs flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                      activeTab === 'orders'
                        ? 'bg-stone-950 text-white'
                        : 'text-stone-600 hover:bg-stone-200/60'
                    }`}
                  >
                    <Package className="w-3.5 h-3.5 stroke-[1.5]" />
                    <span>Dispatches ({currentUser.orders.length})</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('addresses')}
                    className={`px-4 py-2.5 rounded-full font-semibold text-xs flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                      activeTab === 'addresses'
                        ? 'bg-stone-950 text-white'
                        : 'text-stone-600 hover:bg-stone-200/60'
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5 stroke-[1.5]" />
                    <span>Jobsites ({currentUser.savedAddresses.length})</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('profile')}
                    className={`px-4 py-2.5 rounded-full font-semibold text-xs flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                      activeTab === 'profile'
                        ? 'bg-stone-950 text-white'
                        : 'text-stone-600 hover:bg-stone-200/60'
                    }`}
                  >
                    <User className="w-3.5 h-3.5 stroke-[1.5]" />
                    <span>Trade Credit</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onLogout}
                  className="py-2 px-4 bg-stone-200/70 hover:bg-rose-100 hover:text-rose-800 text-stone-700 font-semibold text-xs rounded-full flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0"
                >
                  <LogOut className="w-3.5 h-3.5 stroke-[1.5]" />
                  <span className="hidden md:inline">Sign Out</span>
                </button>
              </div>

              {/* Right Content */}
              <div className="flex-1 p-6 overflow-y-auto">
                {activeTab === 'orders' && (
                  <div className="space-y-4">
                    <h3 className="text-base font-bold text-stone-950 font-display">Dispatch &amp; Order Ledger</h3>

                    {currentUser.orders.length === 0 ? (
                      <div className="py-12 text-center ring-1 ring-black/[0.06] rounded-3xl space-y-2">
                        <Package className="w-8 h-8 text-stone-300 stroke-[1.25] mx-auto" />
                        <p className="text-xs text-stone-500">No material dispatches recorded yet.</p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {currentUser.orders.map((order) => (
                          <div
                            key={order.orderId}
                            className="bg-stone-50/90 ring-1 ring-black/[0.06] rounded-3xl p-5 space-y-3.5"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs border-b border-black/[0.06] pb-3">
                              <div className="flex items-center gap-2 text-stone-500">
                                <span className="font-mono font-bold text-stone-950 tabular-nums">
                                  {order.orderId}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span className="font-mono tabular-nums">{order.date}</span>
                                <span aria-hidden="true">·</span>
                                <span className="text-emerald-700 font-semibold">
                                  {order.status}
                                </span>
                              </div>
                              <span className="font-bold text-stone-950 font-mono tabular-nums text-sm">
                                ₦{order.grandTotal.toLocaleString()}
                              </span>
                            </div>

                            <div className="text-xs space-y-1.5">
                              {order.items.map((it, idx) => (
                                <div key={idx} className="flex justify-between text-stone-600 gap-4">
                                  <span>{it.quantity} × {it.product.name}</span>
                                  <span className="font-mono tabular-nums shrink-0">
                                    ₦{(it.product.price * it.quantity).toLocaleString()}
                                  </span>
                                </div>
                              ))}
                            </div>

                            <div className="flex justify-end gap-2 pt-2 border-t border-black/[0.06]">
                              <button
                                type="button"
                                onClick={() => setSelectedInvoiceOrder(order)}
                                className="px-4 py-1.5 bg-white ring-1 ring-black/[0.08] rounded-full text-xs font-medium text-stone-700 hover:bg-stone-100 flex items-center gap-1.5 cursor-pointer"
                              >
                                <Printer className="w-3 h-3 stroke-[1.5]" />
                                <span>Tax Invoice</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  onReorder(order.items);
                                  onClose();
                                }}
                                className="px-4 py-1.5 bg-stone-950 hover:bg-orange-600 text-white rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                              >
                                <RotateCcw className="w-3 h-3 stroke-[1.5]" />
                                <span>Reorder Specs</span>
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'addresses' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-bold text-stone-950 font-display">Registered Jobsite Drop Zones</h3>
                      <button
                        type="button"
                        onClick={() => setShowAddAddress(true)}
                        className="px-4 py-2 bg-stone-950 hover:bg-orange-600 text-white font-semibold text-xs rounded-full flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5 stroke-[1.75]" />
                        <span>Add Jobsite</span>
                      </button>
                    </div>

                    {showAddAddress && (
                      <form onSubmit={handleCreateAddress} className="p-5 bg-stone-50 rounded-3xl ring-1 ring-black/[0.08] space-y-3 text-xs">
                        <div>
                          <label className="block font-medium text-stone-700 mb-1">Site Designation</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Victoria Island Commercial Tower"
                            value={newAddrLabel}
                            onChange={(e) => setNewAddrLabel(e.target.value)}
                            className="w-full px-3.5 py-2 bg-white ring-1 ring-black/[0.08] rounded-xl"
                          />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block font-medium text-stone-700 mb-1">Street Address</label>
                            <input
                              type="text"
                              required
                              placeholder="Plot 45 Ahmadu Bello Way"
                              value={newAddrStreet}
                              onChange={(e) => setNewAddrStreet(e.target.value)}
                              className="w-full px-3.5 py-2 bg-white ring-1 ring-black/[0.08] rounded-xl"
                            />
                          </div>
                          <div>
                            <label className="block font-medium text-stone-700 mb-1">City</label>
                            <input
                              type="text"
                              required
                              placeholder="Lagos"
                              value={newAddrCity}
                              onChange={(e) => setNewAddrCity(e.target.value)}
                              className="w-full px-3.5 py-2 bg-white ring-1 ring-black/[0.08] rounded-xl"
                            />
                          </div>
                        </div>
                        <div className="flex gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => setShowAddAddress(false)}
                            className="px-4 py-2 bg-stone-200 text-stone-700 rounded-full font-semibold cursor-pointer"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            className="px-4 py-2 bg-orange-600 text-white rounded-full font-semibold cursor-pointer"
                          >
                            Save Jobsite
                          </button>
                        </div>
                      </form>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {currentUser.savedAddresses.map((addr) => (
                        <div
                          key={addr.id}
                          className="p-4 bg-stone-50/90 ring-1 ring-black/[0.06] rounded-2xl space-y-1.5 text-xs"
                        >
                          <div className="flex items-center justify-between gap-2 font-semibold text-stone-950">
                            <span>{addr.label}</span>
                            {addr.isDefault && (
                              <span className="text-[11px] text-orange-600 font-medium">
                                Primary Site
                              </span>
                            )}
                          </div>
                          <p className="text-stone-600">{addr.street}, {addr.city}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'profile' && (
                  <div className="space-y-4 text-xs">
                    <h3 className="text-base font-bold text-stone-950 font-display">Corporate Profile &amp; Credit</h3>
                    <div className="p-5 bg-stone-50/90 rounded-3xl ring-1 ring-black/[0.06] space-y-3">
                      <div className="flex justify-between">
                        <span className="text-stone-500">Principal Contact</span>
                        <strong className="text-stone-900">{currentUser.name}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-500">Registered Entity</span>
                        <strong className="text-stone-900">{currentUser.companyName}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-500">Net-30 Credit Facility</span>
                        <strong className="text-stone-900 font-mono tabular-nums">
                          ₦{currentUser.net30CreditLimit.toLocaleString()}
                        </strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-500">Current Utilized Balance</span>
                        <strong className="text-orange-600 font-mono tabular-nums">
                          ₦{currentUser.creditUsed.toLocaleString()}
                        </strong>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* INVOICE POPUP */}
          {selectedInvoiceOrder && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/60 backdrop-blur-sm">
              <div className="doppelrand-shell max-w-lg w-full">
                <div className="doppelrand-core p-6 space-y-4 relative">
                  <button
                    type="button"
                    onClick={() => setSelectedInvoiceOrder(null)}
                    className="absolute top-5 right-5 w-8 h-8 bg-stone-100 hover:bg-stone-200 rounded-full flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-4 h-4 stroke-[1.75]" />
                  </button>

                  <div className="border-b border-black/[0.06] pb-3">
                    <h3 className="text-lg font-bold text-stone-950 font-display">Commercial Tax Invoice</h3>
                    <p className="text-xs text-stone-500">BuildTech Hub Central Distribution Depot</p>
                  </div>

                  <div className="text-xs space-y-3">
                    <div className="flex justify-between">
                      <span>Invoice #: <strong className="font-mono tabular-nums">{selectedInvoiceOrder.orderId}</strong></span>
                      <span>Date: <strong className="font-mono tabular-nums">{selectedInvoiceOrder.date}</strong></span>
                    </div>

                    <div className="ring-1 ring-black/[0.06] rounded-2xl p-3.5 bg-stone-50 divide-y divide-black/[0.06]">
                      {selectedInvoiceOrder.items.map((it, idx) => (
                        <div key={idx} className="py-1.5 flex justify-between gap-4">
                          <span>{it.quantity} × {it.product.name}</span>
                          <span className="font-mono font-bold tabular-nums shrink-0">
                            ₦{(it.product.price * it.quantity).toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="text-right pt-1">
                      <div className="font-bold text-sm text-stone-950">
                        Total Settled:{' '}
                        <span className="text-orange-600 font-mono tabular-nums">
                          ₦{selectedInvoiceOrder.grandTotal.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="w-full py-3 bg-stone-950 hover:bg-orange-600 text-white font-semibold text-xs rounded-full flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Printer className="w-4 h-4 stroke-[1.5]" />
                    <span>Print Official Tax Invoice</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
