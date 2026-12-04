import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check, Search } from 'lucide-react';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { Header, type ActiveView } from './components/Header';
import { ProductCard } from './components/ProductCard';
import {
  CATEGORIES,
  PRODUCTS,
  formatPrice,
  type Product,
  type ProductCategory,
} from './data/products';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name';

const CART_STORAGE_KEY = 'st_philip_cart_v1';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [cartOpen, setCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved) as Array<{ productId: number; size: string; quantity: number }>;
      return parsed
        .map((entry) => {
          const product = PRODUCTS.find((p) => p.id === entry.productId);
          if (!product) return null;
          return {
            product,
            size: entry.size || product.sizes[0],
            quantity: Math.max(1, entry.quantity),
          };
        })
        .filter((x): x is CartItem => x !== null);
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      const serialized = cartItems.map((item) => ({
        productId: item.product.id,
        size: item.size,
        quantity: item.quantity,
      }));
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(serialized));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (product: Product, size?: string) => {
    const chosenSize = size || product.sizes[0];
    setCartItems((prev) => {
      const idx = prev.findIndex(
        (item) => item.product.id === product.id && item.size === chosenSize,
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        return next;
      }
      return [...prev, { product, size: chosenSize, quantity: 1 }];
    });
    setToastMessage(`Added ${product.name} (${chosenSize}) to cart`);
  };

  const handleUpdateQuantity = (productId: number, size: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (productId: number, size: string) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.size === size)),
    );
  };

  const handleNavigateHome = (sectionId?: string) => {
    setActiveView('home');
    window.setTimeout(() => {
      if (sectionId) {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 30);
  };

  const handleNavigateShop = (category: ProductCategory | 'All' = 'All') => {
    setSelectedCategory(category);
    setActiveView('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const featuredProducts = useMemo(
    () => PRODUCTS.filter((p) => p.featured).slice(0, 4),
    [],
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = PRODUCTS.filter((p) => {
      const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return Number(b.featured) - Number(a.featured) || a.id - b.id;
    });
  }, [selectedCategory, searchQuery, sortBy]);

  const heroShirt = PRODUCTS[0];
  const heroShoe = PRODUCTS[5];

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#130051]">
      <Header
        activeView={activeView}
        cartCount={cartCount}
        onNavigateHome={handleNavigateHome}
        onNavigateShop={handleNavigateShop}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">
        {activeView === 'home' ? (
          <>
            <section className="py-12 md:py-16 border-b border-[#E2DFD7]">
              <div className="max-w-[1180px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-6 space-y-5">
                  <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#130051] leading-[1.12] text-balance">
                    Apparel which won&apos;t break your bank.
                  </h1>
                  <p className="text-base sm:text-lg text-[#565282] max-w-[46ch] leading-relaxed">
                    Discover our latest collection of quality men&apos;s wear at affordable prices.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => handleNavigateShop('All')}
                      className="bg-[#FED404] hover:bg-[#ECC300] text-[#130051] px-6 py-3 rounded-full text-sm font-semibold transition-colors cursor-pointer"
                    >
                      Shop the collection
                    </button>
                    <a
                      href="#featured"
                      className="bg-white hover:bg-[#F3F1EB] text-[#130051] border border-[#E2DFD7] px-6 py-3 rounded-full text-sm font-semibold transition-colors"
                    >
                      See bestsellers
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-5">
                  <div className="bg-white rounded-[14px] border border-[#E2DFD7] overflow-hidden">
                    <div className="aspect-[4/3] bg-[#F3F1EB] overflow-hidden">
                      <img
                        src={heroShirt.image}
                        alt={heroShirt.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <p className="text-xs text-[#565282]">{heroShirt.category}</p>
                      <p className="font-display text-sm sm:text-base font-semibold text-[#130051] truncate mt-0.5">
                        {heroShirt.name}
                      </p>
                      <p className="text-sm font-bold text-[#130051] tabular-nums mt-1">
                        {formatPrice(heroShirt.price)}
                      </p>
                    </div>
                  </div>

                  <div className="bg-white rounded-[14px] border border-[#E2DFD7] overflow-hidden">
                    <div className="aspect-[4/3] bg-[#F3F1EB] overflow-hidden">
                      <img
                        src={heroShoe.image}
                        alt={heroShoe.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <p className="text-xs text-[#565282]">{heroShoe.category}</p>
                      <p className="font-display text-sm sm:text-base font-semibold text-[#130051] truncate mt-0.5">
                        {heroShoe.name}
                      </p>
                      <p className="text-sm font-bold text-[#130051] tabular-nums mt-1">
                        {formatPrice(heroShoe.price)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section id="featured" className="py-14">
              <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
                <div className="flex items-baseline justify-between gap-4 mb-6">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#130051]">
                    Bestsellers
                  </h2>
                  <button
                    type="button"
                    onClick={() => handleNavigateShop('All')}
                    className="text-sm font-semibold text-[#130051] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    View all →
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {featuredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onAddToCart={handleAddToCart}
                    />
                  ))}
                </div>
              </div>
            </section>

            <section className="py-14 bg-[#ECE9E1] border-y border-[#E2DFD7]">
              <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
                <div className="mb-6">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#130051]">
                    Shop by category
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {CATEGORIES.map((category) => {
                    const itemsInCat = PRODUCTS.filter((p) => p.category === category);
                    const previewImage = itemsInCat[0]?.image ?? '';

                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => handleNavigateShop(category)}
                        className="group bg-white rounded-[14px] overflow-hidden text-left border border-[#E2DFD7] flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#130051]"
                      >
                        <div className="aspect-[16/10] w-full bg-[#F3F1EB] overflow-hidden">
                          <img
                            src={previewImage}
                            alt={`${category} collection`}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-5 flex items-center justify-between gap-4 border-t border-[#E2DFD7]">
                          <div>
                            <h3 className="font-display text-2xl font-bold text-[#130051]">
                              {category}
                            </h3>
                            <p className="text-sm text-[#565282] mt-0.5 tabular-nums">
                              {itemsInCat.length} items
                            </p>
                          </div>
                          <span className="h-9 w-9 rounded-full bg-[#FED404] text-[#130051] grid place-items-center shrink-0">
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            <section id="about" className="py-16">
              <div className="max-w-[740px] mx-auto px-4 sm:px-6 text-center space-y-4">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#130051]">
                  About us
                </h2>
                <p className="text-base sm:text-lg text-[#565282] leading-relaxed">
                  Located right in the heart of Makola Market, ST. Philip Enterprise is your go-to destination for quality, stylish menswear. Whether you are dressing for the office, a special occasion, or everyday comfort, we offer a curated selection of sharp shirts and durable, well-crafted shoes designed to keep you looking your best without breaking the bank. Visit us at Makola today for dependable style and great value.
                </p>
              </div>
            </section>
          </>
        ) : (
          <section className="py-10 md:py-14">
            <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
              <div className="mb-8">
                <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#130051]">
                  {selectedCategory === 'All' ? 'The collection' : selectedCategory}
                </h1>
                <p className="text-base text-[#565282] mt-1">
                  Everything we carry, in one place.
                </p>
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                <div className="flex items-center gap-2 flex-wrap" role="group" aria-label="Filter by category">
                  {(['All', ...CATEGORIES] as const).map((cat) => {
                    const active = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-4 py-2 rounded-full text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-[#130051] border-[#130051] text-white'
                            : 'bg-white border-[#E2DFD7] text-[#130051] hover:border-[#130051]'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <div className="relative">
                    <Search
                      className="w-4 h-4 text-[#565282] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search products…"
                      aria-label="Search products"
                      className="w-full sm:w-60 pl-10 pr-4 py-2 rounded-full bg-white border border-[#E2DFD7] text-sm text-[#130051] placeholder:text-[#565282]/70 focus:outline-none focus:border-[#130051]"
                    />
                  </div>

                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    aria-label="Sort products"
                    className="px-4 py-2 rounded-full bg-white border border-[#E2DFD7] text-sm font-medium text-[#130051] focus:outline-none focus:border-[#130051] cursor-pointer"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-asc">Price: low to high</option>
                    <option value="price-desc">Price: high to low</option>
                    <option value="name">Name A-Z</option>
                  </select>
                </div>
              </div>

              <p className="text-sm text-[#565282] mb-6 tabular-nums">
                Showing {filteredProducts.length} of {PRODUCTS.length} items
              </p>

              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onAddToCart={handleAddToCart}
                    />
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-[14px] border border-[#E2DFD7] py-14 px-6 text-center">
                  <p className="font-display text-lg font-semibold text-[#130051] mb-2">
                    No matching items found
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory('All');
                      setSearchQuery('');
                    }}
                    className="bg-[#FED404] hover:bg-[#ECC300] text-[#130051] px-5 py-2 rounded-full text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Reset filters
                  </button>
                </div>
              )}
            </div>
          </section>
        )}
      </main>

      <footer className="border-t border-[#E2DFD7] bg-[#FAF9F6] py-8">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 text-center text-sm text-[#565282]">
          <p>
            &copy; {new Date().getFullYear()} ST. Philip Enterprise. All rights reserved.
          </p>
        </div>
      </footer>

      <CartDrawer
        isOpen={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />

      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-5 left-1/2 -translate-x-1/2 z-40 transition-all duration-200 pointer-events-none ${
          toastMessage ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        {toastMessage && (
          <div className="inline-flex items-center gap-2 bg-[#130051] text-white px-5 py-2.5 rounded-full text-sm font-medium shadow-md">
            <Check className="w-4 h-4 text-[#FED404]" aria-hidden="true" />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>
    </div>
  );
}
