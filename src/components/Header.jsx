import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function Header({ compact = false }) {
  const { isDark, toggleTheme, totalItems, openCart, openSearch, openInfo } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isProductsActive = location.pathname.startsWith('/product');

  const handleSectionLink = (e, hash) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (location.pathname === '/') {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    navigate(`/${hash}`);
  };

  if (compact) {
    return (
      <header className="sticky top-0 z-40 w-full glass-surface border-b transition-colors duration-surface-enter">
        <div className="max-w-md mx-auto px-3 sm:px-gutter-md h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 sm:gap-gutter-sm min-w-0">
            <a
              href="/#products"
              onClick={(e) => handleSectionLink(e, '#products')}
              aria-label="Back to all powders"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full glass-surface border text-light-primary dark:text-dark-primary hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors shrink-0"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_back</span>
            </a>
            <Link to="/" className="flex items-center gap-1.5 min-w-0">
              <span className="w-7 h-7 rounded-full bg-light-primary dark:bg-dark-primary text-lime-accent dark:text-dark-on-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">eco</span>
              </span>
              <span className="font-headline text-sm sm:text-title-md tracking-wide text-light-primary dark:text-dark-primary font-semibold truncate">
                ORGANIC POWERS
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              aria-pressed={isDark}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full glass-surface border text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {isDark ? 'light_mode' : 'dark_mode'}
              </span>
            </button>

            <button
              type="button"
              onClick={openSearch}
              aria-label="Search organic powders"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full glass-surface border text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">search</span>
            </button>

            <button
              type="button"
              onClick={openCart}
              aria-label="Open shopping bag"
              className="relative inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container dark:hover:bg-dark-tertiary transition-colors"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">shopping_bag</span>
              <span className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-lime-accent text-light-primary font-label text-label-sm tabular-nums">
                {totalItems}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Open menu"
              aria-expanded={mobileMenuOpen}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full glass-surface border text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">menu</span>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-light-outline-variant/40 dark:border-dark-outline-variant/40 bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-md px-gutter-md py-gutter-md max-w-md mx-auto">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-gutter-xs">
              <a href="/#home" onClick={(e) => handleSectionLink(e, '#home')} className="py-2 font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">Home</a>
              <a href="/#about" onClick={(e) => handleSectionLink(e, '#about')} className="py-2 font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">About</a>
              <a href="/#products" onClick={(e) => handleSectionLink(e, '#products')} className="py-2 font-label text-label-lg text-light-primary dark:text-dark-primary">Products</a>
              <button type="button" onClick={() => { setMobileMenuOpen(false); openInfo('orders'); }} className="py-2 text-left font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">Orders</button>
              <a href="/#contact" onClick={(e) => handleSectionLink(e, '#contact')} className="py-2 font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">Contact</a>
              <button type="button" onClick={() => { setMobileMenuOpen(false); openInfo('login'); }} className="py-2 text-left font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">Login</button>
            </nav>
          </div>
        )}
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-40 w-full glass-surface border-b transition-colors duration-surface-enter">
      <div className="max-w-site mx-auto px-3 sm:px-6 lg:px-8 h-16 md:h-[76px] flex items-center justify-between gap-2 sm:gap-4">
        <a
          href="/#home"
          onClick={(e) => handleSectionLink(e, '#home')}
          className="flex items-center gap-2 sm:gap-gutter-sm min-w-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary rounded-sm"
        >
          <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-light-primary dark:bg-dark-primary text-lime-accent dark:text-dark-on-primary flex items-center justify-center shrink-0 transition-transform duration-state-change group-hover:scale-105">
            <span className="material-symbols-outlined text-title-md sm:text-title-lg" aria-hidden="true">eco</span>
          </span>
          <span className="font-headline text-[15px] sm:text-title-lg tracking-wide text-light-primary dark:text-dark-primary font-semibold truncate">
            ORGANIC POWERS
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6 xl:gap-8 shrink-0">
          <a
            href="/#home"
            onClick={(e) => handleSectionLink(e, '#home')}
            className={`font-label text-label-lg transition-colors duration-state-change whitespace-nowrap ${
              !isProductsActive
                ? 'text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary'
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary'
            }`}
          >
            Home
          </a>
          <a
            href="/#about"
            onClick={(e) => handleSectionLink(e, '#about')}
            className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change whitespace-nowrap"
          >
            About
          </a>
          <a
            href="/#products"
            onClick={(e) => handleSectionLink(e, '#products')}
            className={`font-label text-label-lg transition-colors duration-state-change whitespace-nowrap ${
              isProductsActive
                ? 'text-light-primary dark:text-dark-primary'
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary'
            }`}
          >
            Products
          </a>
          <button
            type="button"
            onClick={() => openInfo('orders')}
            className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change whitespace-nowrap"
          >
            Orders
          </button>
          <a
            href="/#contact"
            onClick={(e) => handleSectionLink(e, '#contact')}
            className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change whitespace-nowrap"
          >
            Contact
          </a>
          <button
            type="button"
            onClick={() => openInfo('login')}
            className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change whitespace-nowrap"
          >
            Login
          </button>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-pressed={isDark}
            className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full glass-surface border text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
          >
            <span className="material-symbols-outlined text-title-md sm:text-title-lg" aria-hidden="true">
              {isDark ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          <button
            type="button"
            onClick={openSearch}
            aria-label="Search organic powders"
            className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full glass-surface border text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
          >
            <span className="material-symbols-outlined text-title-md sm:text-title-lg" aria-hidden="true">search</span>
          </button>

          <button
            type="button"
            onClick={openCart}
            aria-label="Open shopping bag"
            className="relative inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container dark:hover:bg-dark-tertiary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
          >
            <span className="material-symbols-outlined text-title-md sm:text-title-lg" aria-hidden="true">shopping_bag</span>
            <span className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-[18px] h-[18px] sm:min-w-[20px] sm:h-5 px-1 rounded-full bg-lime-accent text-light-on-surface font-label text-label-sm tabular-nums">
              {totalItems}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full glass-surface border text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-title-md sm:text-title-lg" aria-hidden="true">menu</span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-light-surface-container-low/95 dark:bg-dark-surface-container-low/95 backdrop-blur-md border-t border-light-outline-variant/40 dark:border-dark-outline-variant/40 px-4 sm:px-6 py-gutter-md">
          <nav aria-label="Mobile navigation" className="max-w-site mx-auto flex flex-col gap-1">
            <a href="/#home" onClick={(e) => handleSectionLink(e, '#home')} className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface py-2">Home</a>
            <a href="/#about" onClick={(e) => handleSectionLink(e, '#about')} className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant py-2">About</a>
            <a href="/#products" onClick={(e) => handleSectionLink(e, '#products')} className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant py-2">Products</a>
            <button type="button" onClick={() => { setMobileMenuOpen(false); openInfo('orders'); }} className="text-left font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant py-2">Orders</button>
            <a href="/#contact" onClick={(e) => handleSectionLink(e, '#contact')} className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant py-2">Contact</a>
            <button type="button" onClick={() => { setMobileMenuOpen(false); openInfo('login'); }} className="text-left font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant py-2">Login</button>
          </nav>
        </div>
      )}
    </header>
  );
}
