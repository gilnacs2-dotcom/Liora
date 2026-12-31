import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { STORE_CONFIG, buildWhatsAppChatUrl } from '../config';
import { useCart } from '../context/CartContext';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
] as const;

export function Layout({ children }: { children: ReactNode }) {
  const { itemCount, lastAddedMessage, dismissToast } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        dismissToast();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dismissToast]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F5] text-[#2B2B2B]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#9D4E5F] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 border-b border-[#E5DCD9] bg-[#FAF7F5]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 md:gap-8 px-4 sm:px-6 lg:px-8 h-16">
          {/* Zone 1: Brand wordmark */}
          <Link
            to="/"
            className="font-serif text-xl sm:text-2xl font-medium tracking-tight text-[#2B2B2B] whitespace-nowrap shrink-0 rounded-sm"
          >
            {STORE_CONFIG.brandName}
          </Link>

          {/* Zone 2: Primary navigation */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `text-sm whitespace-nowrap shrink-0 transition-colors pb-0.5 border-b ${
                    isActive
                      ? 'text-[#9D4E5F] border-[#9D4E5F] font-medium'
                      : 'text-[#2B2B2B]/80 border-transparent hover:text-[#2B2B2B] hover:border-[#E5DCD9]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Single primary action (Cart) + mobile menu toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/cart"
              className="inline-flex items-center gap-2 rounded-lg bg-[#9D4E5F] px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#833D4C] whitespace-nowrap shrink-0 min-h-[40px]"
              aria-label={`Shopping cart with ${itemCount} ${itemCount === 1 ? 'item' : 'items'}`}
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span>Cart</span>
              <span className="tabular-nums text-white/95">({itemCount})</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center rounded-lg border border-[#E5DCD9] p-2 text-[#2B2B2B] hover:bg-[#F1DEDB]/60 transition-colors min-h-[40px] min-w-[40px] cursor-pointer"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="md:hidden border-t border-[#E5DCD9] bg-[#FAF7F5] px-4 py-3"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `block rounded-lg px-3 py-3 text-base transition-colors ${
                        isActive
                          ? 'bg-[#F1DEDB] text-[#2B2B2B] font-medium'
                          : 'text-[#2B2B2B] hover:bg-[#F1DEDB]/50'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Subtle feedback toast when adding an item */}
      {lastAddedMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 left-5 sm:left-auto z-50 flex items-center justify-between gap-4 rounded-xl bg-[#2B2B2B] px-4 py-3 text-sm text-[#FAF7F5] shadow-lg max-w-sm"
        >
          <span>{lastAddedMessage}</span>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/cart"
              className="font-medium text-[#F1DEDB] underline underline-offset-4 hover:text-white whitespace-nowrap"
            >
              View cart
            </Link>
            <button
              type="button"
              onClick={dismissToast}
              aria-label="Dismiss notification"
              className="text-[#FAF7F5]/75 hover:text-white p-0.5 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <footer className="border-t border-[#E5DCD9] bg-[#F1DEDB]/65 mt-16 sm:mt-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div className="sm:col-span-2">
              <p className="font-serif text-2xl text-[#2B2B2B]">{STORE_CONFIG.brandName}</p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#5C5553]">
                {STORE_CONFIG.tagline} {STORE_CONFIG.dispatchNote}
              </p>
              <p className="mt-4 text-xs text-[#5C5553]">{STORE_CONFIG.locationNote}</p>
            </div>

            <div>
              <h2 className="font-sans text-xs font-semibold tracking-wider text-[#2B2B2B] uppercase">
                Explore
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link to="/shop" className="text-[#5C5553] hover:text-[#9D4E5F] transition-colors">
                    All Products
                  </Link>
                </li>
                <li>
                  <Link to="/shop?category=Skincare" className="text-[#5C5553] hover:text-[#9D4E5F] transition-colors">
                    Skincare
                  </Link>
                </li>
                <li>
                  <Link to="/shop?category=Makeup" className="text-[#5C5553] hover:text-[#9D4E5F] transition-colors">
                    Makeup
                  </Link>
                </li>
                <li>
                  <Link to="/shop?category=Haircare" className="text-[#5C5553] hover:text-[#9D4E5F] transition-colors">
                    Haircare
                  </Link>
                </li>
                <li>
                  <Link to="/shop?category=Body%20Care" className="text-[#5C5553] hover:text-[#9D4E5F] transition-colors">
                    Body Care
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-sans text-xs font-semibold tracking-wider text-[#2B2B2B] uppercase">
                Help
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link to="/about" className="text-[#5C5553] hover:text-[#9D4E5F] transition-colors">
                    About us
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-[#5C5553] hover:text-[#9D4E5F] transition-colors">
                    Contact &amp; FAQ
                  </Link>
                </li>
                <li>
                  <Link to="/cart" className="text-[#5C5553] hover:text-[#9D4E5F] transition-colors">
                    Your cart ({itemCount})
                  </Link>
                </li>
                <li>
                  <a
                    href={buildWhatsAppChatUrl(`Hello ${STORE_CONFIG.brandName}, I have a question about your products.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#5C5553] hover:text-[#9D4E5F] transition-colors"
                  >
                    Chat on WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${STORE_CONFIG.email}`}
                    className="text-[#5C5553] hover:text-[#9D4E5F] transition-colors break-all"
                  >
                    {STORE_CONFIG.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#E5DCD9] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-[#5C5553]">
            <p>© {new Date().getFullYear()} {STORE_CONFIG.brandName}. All rights reserved.</p>
            <p>Direct ordering via WhatsApp. No online payment required.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
