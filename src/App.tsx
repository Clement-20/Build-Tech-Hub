import React, { useState, useRef, useMemo } from 'react';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { Calculators } from './components/Calculators';
import { AiProjectAssistant } from './components/AiProjectAssistant';
import { FilterBar } from './components/FilterBar';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { SavedQuotesModal } from './components/SavedQuotesModal';
import { UserAccountModal } from './components/UserAccountModal';
import { Footer } from './components/Footer';
import { InstallAppBanner } from './components/InstallAppBanner';
import { MobileBottomNav } from './components/MobileBottomNav';

import { INITIAL_PRODUCTS } from './data/products';
import {
  Product,
  CartItem,
  Category,
  FilterOptions,
  SavedQuote,
  UserProfile,
  UserAddress,
  OrderHistoryItem,
} from './types';

const INITIAL_DEMO_USER: UserProfile = {
  id: 'usr-vance-construction',
  name: 'Prosper Vance',
  email: 'prosper@vanceconstruction.ng',
  companyName: 'Vance Infrastructure Ltd',
  phone: '0803 382 9102',
  licenseNumber: 'RC-1092831 / SONCAP',
  role: 'General Contractor',
  net30CreditLimit: 50000000,
  creditUsed: 12450000,
  savedAddresses: [
    {
      id: 'addr-lekki-site',
      label: 'Main Jobsite - Lekki Peninsula Phase 1',
      recipientName: 'Prosper Vance (Site Director)',
      recipientPhone: '0803 382 9102',
      street: 'Plot 14 Admiralty Way, Lekki Phase 1',
      city: 'Lekki / Lagos',
      state: 'Lagos State',
      zipCode: '101233',
      isDefault: true,
      notes: 'Flatbed crane drop zone near Gate 2',
    },
    {
      id: 'addr-ikeja-hub',
      label: 'Ikeja Central Yard & Warehouse',
      recipientName: 'Marcus Brody (Supply Chain Manager)',
      recipientPhone: '0802 829 1029',
      street: 'Plot 88 Industrial Avenue, Ikeja',
      city: 'Ikeja',
      state: 'Lagos State',
      zipCode: '100271',
      isDefault: false,
    },
    {
      id: 'addr-abuja-site',
      label: 'Abuja Commercial Plaza Site',
      recipientName: 'Sarah Lin (Project Engineer)',
      recipientPhone: '0805 918 2039',
      street: '310 Central Business District',
      city: 'Abuja',
      state: 'FCT Abuja',
      zipCode: '900211',
      isDefault: false,
    },
  ],
  orders: [
    {
      orderId: 'BTH-921048',
      date: '2026-08-05',
      status: 'Dispatched',
      jobsiteName: 'Main Jobsite - Lekki Peninsula Phase 1',
      items: [
        { product: INITIAL_PRODUCTS[0], quantity: 10 },
        { product: INITIAL_PRODUCTS[5], quantity: 100 },
      ],
      subtotal: 5830000.0,
      discountTotal: 583000.0,
      freightFee: 95000.0,
      tax: 393525.0,
      grandTotal: 5735525.0,
      shippingAddress: {
        id: 'addr-lekki-site',
        label: 'Main Jobsite - Lekki Peninsula Phase 1',
        recipientName: 'Alex Vance',
        recipientPhone: '0803 382 9102',
        street: 'Plot 14 Admiralty Way, Lekki Phase 1',
        city: 'Lekki / Lagos',
        state: 'Lagos State',
        zipCode: '101233',
        isDefault: true,
      },
      poNumber: 'PO-2026-9081',
      paymentMethod: 'invoice_net30',
      trackingNumber: 'TRK-BOOM-992014',
      estimatedDelivery: '2026-08-10',
    },
  ],
};

export default function App() {
  const [products] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      product: INITIAL_PRODUCTS[0],
      quantity: 2,
      customNote: 'East Warehouse Framing',
    },
    {
      product: INITIAL_PRODUCTS[1],
      quantity: 25,
      customNote: 'Slab Footing Mix',
    },
  ]);

  const [currentUser, setCurrentUser] = useState<UserProfile | null>(INITIAL_DEMO_USER);
  const [accountOpen, setAccountOpen] = useState<boolean>(false);

  const [zipCode, setZipCode] = useState<string>('Lagos (Ikeja / Lekki)');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const [cartOpen, setCartOpen] = useState<boolean>(false);
  const [quotesOpen, setQuotesOpen] = useState<boolean>(false);
  const [savedQuotes, setSavedQuotes] = useState<SavedQuote[]>([
    {
      id: 'QUOTE-884210',
      createdAt: '2026-08-08',
      title: 'Lekki Commercial Slab Takeoff',
      items: [
        { product: INITIAL_PRODUCTS[0], quantity: 5 },
        { product: INITIAL_PRODUCTS[5], quantity: 60 },
      ],
      subtotal: 3013000,
      discountTotal: 242500,
      estimatedFreight: 95000,
      grandTotal: 2865500,
      status: 'Approved',
    },
  ]);

  const [filterOptions, setFilterOptions] = useState<FilterOptions>({
    searchQuery: '',
    category: 'All',
    brand: 'All Brands',
    minPrice: 0,
    maxPrice: 2000000,
    inStockOnly: false,
    selectedSpecs: {},
    sortBy: 'featured',
  });

  const calculatorRef = useRef<HTMLDivElement>(null);
  const aiAssistantRef = useRef<HTMLDivElement>(null);
  const catalogRef = useRef<HTMLDivElement>(null);

  const handleScrollToCalculators = () => {
    calculatorRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleScrollToAiAssistant = () => {
    aiAssistantRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleScrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleLogin = (email: string) => {
    if (email.toLowerCase().includes('vance')) {
      setCurrentUser(INITIAL_DEMO_USER);
    } else {
      const newUser: UserProfile = {
        id: `usr-${Date.now()}`,
        name: email.split('@')[0],
        email,
        companyName: `${email.split('@')[0].toUpperCase()} Contracting`,
        phone: '0803 234 5678',
        role: 'General Contractor',
        net30CreditLimit: 25000000,
        creditUsed: 0,
        savedAddresses: [
          {
            id: `addr-${Date.now()}`,
            label: 'Main Project Site',
            recipientName: email.split('@')[0],
            recipientPhone: '0803 234 5678',
            street: 'Plot 100 Commercial Blvd',
            city: 'Lagos',
            state: 'Lagos State',
            zipCode: '101233',
            isDefault: true,
          },
        ],
        orders: [],
      };
      setCurrentUser(newUser);
    }
  };

  const handleRegister = (
    userData: Omit<UserProfile, 'id' | 'savedAddresses' | 'orders' | 'net30CreditLimit' | 'creditUsed'>
  ) => {
    const newUser: UserProfile = {
      ...userData,
      id: `usr-${Date.now()}`,
      net30CreditLimit: 50000000,
      creditUsed: 0,
      savedAddresses: [
        {
          id: `addr-${Date.now()}`,
          label: 'Primary Yard Location',
          recipientName: userData.name,
          recipientPhone: userData.phone,
          street: 'Plot 500 Logistics Way',
          city: 'Lagos',
          state: 'Lagos State',
          zipCode: '101233',
          isDefault: true,
        },
      ],
      orders: [],
    };
    setCurrentUser(newUser);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const handleAddAddress = (addressData: Omit<UserAddress, 'id'>) => {
    if (!currentUser) return;
    const newAddr: UserAddress = {
      ...addressData,
      id: `addr-${Date.now()}`,
    };
    let updatedAddresses = [...currentUser.savedAddresses];
    if (newAddr.isDefault) {
      updatedAddresses = updatedAddresses.map((a) => ({ ...a, isDefault: false }));
    }
    updatedAddresses.push(newAddr);
    setCurrentUser({
      ...currentUser,
      savedAddresses: updatedAddresses,
    });
  };

  const handleDeleteAddress = (addressId: string) => {
    if (!currentUser) return;
    setCurrentUser({
      ...currentUser,
      savedAddresses: currentUser.savedAddresses.filter((a) => a.id !== addressId),
    });
  };

  const handleSetDefaultAddress = (addressId: string) => {
    if (!currentUser) return;
    setCurrentUser({
      ...currentUser,
      savedAddresses: currentUser.savedAddresses.map((a) => ({
        ...a,
        isDefault: a.id === addressId,
      })),
    });
  };

  const handleOrderCompleted = (order: OrderHistoryItem) => {
    if (!currentUser) return;
    const newCreditUsed =
      order.paymentMethod === 'invoice_net30'
        ? currentUser.creditUsed + order.grandTotal
        : currentUser.creditUsed;

    setCurrentUser({
      ...currentUser,
      creditUsed: newCreditUsed,
      orders: [order, ...currentUser.orders],
    });
  };

  const handleReorder = (items: CartItem[]) => {
    setCartItems(items);
    setCartOpen(true);
  };

  const handleAddToCart = (product: Product, quantity: number, note?: string) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
          customNote: note || updated[existingIndex].customNote,
        };
        return updated;
      } else {
        return [...prev, { product, quantity, customNote: note }];
      }
    });
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleSaveQuote = (quote: SavedQuote) => {
    setSavedQuotes((prev) => [quote, ...prev]);
  };

  const handleLoadQuoteToCart = (quote: SavedQuote) => {
    setCartItems(quote.items);
    setCartOpen(true);
  };

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
        if (filterOptions.category !== 'All' && p.category !== filterOptions.category) return false;
        if (filterOptions.brand !== 'All Brands' && p.brand !== filterOptions.brand) return false;

        const query = searchQuery.toLowerCase().trim();
        if (query) {
          const matchesName = p.name.toLowerCase().includes(query);
          const matchesCategory = p.category.toLowerCase().includes(query);
          const matchesBrand = p.brand.toLowerCase().includes(query);
          const matchesDesc = p.description.toLowerCase().includes(query);
          const specValuesString = Object.values(p.specifications || {}).join(' ').toLowerCase();
          const matchesSpecs = specValuesString.includes(query);

          if (!matchesName && !matchesCategory && !matchesBrand && !matchesDesc && !matchesSpecs) {
            return false;
          }
        }

        if (filterOptions.selectedSpecs) {
          const specsObj = p.specifications || {};
          const specString = (Object.values(specsObj).join(' ') + ' ' + p.description).toLowerCase();

          for (const [, filterVal] of Object.entries(filterOptions.selectedSpecs)) {
            if (!filterVal) continue;
            const valStr = String(filterVal);
            const term = valStr
              .toLowerCase()
              .replace('all materials', '')
              .replace('all dimensions', '')
              .replace('all ratings', '')
              .trim();
            if (term && !specString.includes(term)) {
              return false;
            }
          }
        }

        if (p.price > filterOptions.maxPrice) return false;
        if (filterOptions.inStockOnly && !p.inStock) return false;

        return true;
      })
      .sort((a, b) => {
        if (filterOptions.sortBy === 'price-asc') return a.price - b.price;
        if (filterOptions.sortBy === 'price-desc') return b.price - a.price;
        if (filterOptions.sortBy === 'rating') return b.rating - a.rating;
        if (filterOptions.sortBy === 'discount') {
          const maxA = Math.max(...a.bulkDiscount.map((t) => t.discountPercent), 0);
          const maxB = Math.max(...b.bulkDiscount.map((t) => t.discountPercent), 0);
          return maxB - maxA;
        }
        return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
      });
  }, [products, selectedCategory, filterOptions, searchQuery]);

  const [mobileTab, setMobileTab] = useState<'catalog' | 'calculator' | 'ai' | 'quotes' | 'cart'>('catalog');

  const handleMobileTabSelect = (tab: 'catalog' | 'calculator' | 'ai' | 'quotes' | 'cart') => {
    setMobileTab(tab);
    if (tab === 'catalog') {
      handleScrollToCatalog();
    } else if (tab === 'calculator') {
      handleScrollToCalculators();
    } else if (tab === 'ai') {
      handleScrollToAiAssistant();
    } else if (tab === 'quotes') {
      setQuotesOpen(true);
    } else if (tab === 'cart') {
      setCartOpen(true);
    }
  };

  const cartTotalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const cartTotalSum = cartItems.reduce((sum, item) => {
    const applicableDiscountTier = item.product.bulkDiscount
      .slice()
      .reverse()
      .find((tier) => item.quantity >= tier.threshold);
    const discount = applicableDiscountTier ? applicableDiscountTier.discountPercent : 0;
    const unitPrice = item.product.price * (1 - discount / 100);
    return sum + unitPrice * item.quantity;
  }, 0);

  return (
    <div id="top" className="min-h-[100dvh] bg-[#F6F5F2] text-stone-950 font-sans selection:bg-orange-600 selection:text-white flex flex-col pb-20 md:pb-0 relative">
      {/* Subtle Fixed GPU-Safe Film Grain Overlay */}
      <div className="film-grain-overlay" aria-hidden="true" />

      {/* PWA Install Banner */}
      <InstallAppBanner />

      {/* Floating Island Header (Strict 3-Zone Contract) */}
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        cartCount={cartTotalCount}
        cartTotal={cartTotalSum}
        onOpenCart={() => setCartOpen(true)}
        onOpenQuotes={() => setQuotesOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        currentUser={currentUser}
        onScrollToCalculators={handleScrollToCalculators}
        onScrollToAiAssistant={handleScrollToAiAssistant}
        onScrollToCatalog={handleScrollToCatalog}
        zipCode={zipCode}
        onChangeZipCode={setZipCode}
      />

      {/* Main Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Editorial Split Hero Section */}
        <HeroBanner
          onBrowseAll={handleScrollToCatalog}
          onOpenCalculator={handleScrollToCalculators}
          onOpenAiAssistant={handleScrollToAiAssistant}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          zipCode={zipCode}
          onChangeZipCode={setZipCode}
        />

        {/* 01. Material Specifications Catalog */}
        <section ref={catalogRef} className="py-12 md:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-medium text-stone-500">
                <span className="text-orange-600 font-semibold">01. Certified Inventory</span>
                <span aria-hidden="true">·</span>
                <span>Wholesale Tier Pricing</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-stone-950 tracking-tight font-display">
                {selectedCategory === 'All' ? 'Structural Materials Catalog' : selectedCategory}
              </h2>
            </div>
          </div>

          {/* Machined Filter Deck */}
          <FilterBar
            filterOptions={filterOptions}
            onFilterChange={setFilterOptions}
            onResetFilters={() => {
              setFilterOptions({
                searchQuery: '',
                category: 'All',
                brand: 'All Brands',
                minPrice: 0,
                maxPrice: 2000000,
                inStockOnly: false,
                selectedSpecs: {},
                sortBy: 'featured',
              });
              setSearchQuery('');
              setSelectedCategory('All');
            }}
            totalResults={filteredProducts.length}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />

          {/* 3-Column Architectural Product Grid (Generous Gap-8) */}
          {filteredProducts.length === 0 ? (
            <div className="doppelrand-shell my-8">
              <div className="doppelrand-core py-20 px-6 text-center space-y-4">
                <h3 className="text-lg font-bold text-stone-900 font-display">
                  No matching material specifications found
                </h3>
                <p className="text-xs text-stone-500 max-w-sm mx-auto">
                  Adjust your active category filter or clear the search query to view all certified stock.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                    setFilterOptions({
                      searchQuery: '',
                      category: 'All',
                      brand: 'All Brands',
                      minPrice: 0,
                      maxPrice: 2000000,
                      inStockOnly: false,
                      selectedSpecs: {},
                      sortBy: 'featured',
                    });
                  }}
                  className="px-6 py-2.5 bg-stone-950 hover:bg-orange-600 text-white rounded-full text-xs font-semibold transition-colors cursor-pointer"
                >
                  Reset Catalog Filters
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 my-8">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                  onQuickView={setSelectedProduct}
                />
              ))}
            </div>
          )}
        </section>

        {/* 02. Interactive Jobsite Material Calculators */}
        <div ref={calculatorRef}>
          <Calculators products={products} onAddToCart={handleAddToCart} />
        </div>

        {/* 03. AI Project Materials Takeoff Advisor */}
        <div ref={aiAssistantRef}>
          <AiProjectAssistant
            products={products}
            onAddToCart={handleAddToCart}
            onOpenCart={() => setCartOpen(true)}
          />
        </div>
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals & Drawers */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onSaveQuote={handleSaveQuote}
        zipCode={zipCode}
        currentUser={currentUser}
        onOrderCompleted={handleOrderCompleted}
      />

      <SavedQuotesModal
        isOpen={quotesOpen}
        onClose={() => setQuotesOpen(false)}
        savedQuotes={savedQuotes}
        onLoadQuoteToCart={handleLoadQuoteToCart}
      />

      <UserAccountModal
        isOpen={accountOpen}
        onClose={() => setAccountOpen(false)}
        currentUser={currentUser}
        onLogin={handleLogin}
        onRegister={handleRegister}
        onLogout={handleLogout}
        onAddAddress={handleAddAddress}
        onDeleteAddress={handleDeleteAddress}
        onSetDefaultAddress={handleSetDefaultAddress}
        onReorder={handleReorder}
      />

      {/* Mobile App Bottom Navigation Bar */}
      <MobileBottomNav
        activeTab={mobileTab}
        onSelectTab={handleMobileTabSelect}
        cartCount={cartTotalCount}
        onOpenAccount={() => setAccountOpen(true)}
      />
    </div>
  );
}
