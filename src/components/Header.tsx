import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { ProductCategory } from '../data/products';

export type ActiveView = 'home' | 'shop';

interface HeaderProps {
  activeView: ActiveView;
  cartCount: number;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateShop: (category?: ProductCategory | 'All') => void;
  onOpenCart: () => void;
}

export function Header({
  activeView,
  cartCount,
  onNavigateHome,
  onNavigateShop,
  onOpenCart,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isHomeActive = activeView === 'home';
  const isShopActive = activeView === 'shop';

  const handleLinkClick = (action: () => void) => {
    setMobileMenuOpen(false);
    action();
  };

  const navLinkClass = (active: boolean) =>
    `py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#130051] rounded-sm ${
      active
        ? 'text-[#130051] font-semibold'
        : 'text-[#565282] hover:text-[#130051]'
    }`;

  return (
    <header className="sticky top-0 z-30 bg-[#FAF9F6] border-b border-[#E2DFD7]">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 h-[68px] flex items-center justify-between gap-4 md:gap-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick(() => onNavigateHome());
          }}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#130051] rounded-md"
        >
          <span className="h-9 w-9 rounded-lg bg-[#09061C] border border-[#E2DFD7] overflow-hidden shrink-0 flex items-center justify-center">
            <img
              src="/assets/aistudio/philip2_c8ce60b5.jpg"
              alt="ST. Philip Enterprise Logo"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center scale-[1.45]"
            />
          </span>
          <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#130051]">
            ST. Philip Enterprise
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
          <button
            type="button"
            onClick={() => handleLinkClick(() => onNavigateHome())}
            className={navLinkClass(isHomeActive)}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(() => onNavigateShop('All'))}
            className={navLinkClass(isShopActive)}
          >
            Shop
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(() => onNavigateHome('about'))}
            className={navLinkClass(false)}
          >
            About
          </button>
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping cart with ${cartCount} items`}
            className="inline-flex items-center gap-2 bg-[#130051] hover:bg-[#1E0A6B] text-white px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FED404] focus-visible:ring-offset-2"
          >
            <span>Cart</span>
            <span className="min-w-[1.4rem] h-[1.4rem] px-1 rounded-full bg-[#FED404] text-[#130051] text-xs font-bold grid place-items-center tabular-nums">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden h-10 w-10 rounded-lg border border-[#E2DFD7] bg-white text-[#130051] grid place-items-center hover:bg-[#F3F1EB] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#E2DFD7] bg-[#FAF9F6] px-4 py-3 flex flex-col gap-1"
        >
          <button
            type="button"
            onClick={() => handleLinkClick(() => onNavigateHome())}
            className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
              isHomeActive ? 'bg-[#ECE9E1] text-[#130051] font-semibold' : 'text-[#565282] hover:bg-[#F3F1EB]'
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(() => onNavigateShop('All'))}
            className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
              isShopActive ? 'bg-[#ECE9E1] text-[#130051] font-semibold' : 'text-[#565282] hover:bg-[#F3F1EB]'
            }`}
          >
            Shop
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(() => onNavigateHome('about'))}
            className="text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#565282] hover:bg-[#F3F1EB]"
          >
            About Us
          </button>
        </nav>
      )}
    </header>
  );
}
