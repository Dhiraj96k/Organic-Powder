import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';

export default function SearchModal() {
  const { isSearchOpen, closeSearch, openQuickProduct } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isSearchOpen]);

  if (!isSearchOpen) return null;

  const q = query.trim().toLowerCase();
  const matches = PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.ingredients.toLowerCase().includes(q) ||
      p.shortDesc.toLowerCase().includes(q)
  );

  const handleSelect = (product) => {
    closeSearch();
    if (location.pathname.startsWith('/mobile/product')) {
      navigate(`/mobile/product/${product.id}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (location.pathname.startsWith('/product')) {
      navigate(`/product/${product.id}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      openQuickProduct(product);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="search-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeSearch();
      }}
      className="fixed inset-0 z-50 flex items-start justify-center pt-[clamp(1rem,10svh,5rem)] px-3 sm:px-4 pb-4 bg-light-scrim/50 dark:bg-dark-surface-container-lowest/75 backdrop-blur-sm overflow-y-auto"
    >
      <div className="w-full max-w-xl rounded-lg bg-light-surface-container-lowest/95 dark:bg-dark-surface-container/95 glass-surface p-4 sm:p-6 shadow-xl border max-h-[calc(100svh-2rem)] flex flex-col">
        <div className="flex items-center justify-between gap-3 mb-3 shrink-0">
          <h2 id="search-modal-title" className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
            Search Botanical Powders
          </h2>
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            className="w-9 h-9 rounded-full bg-light-surface-container dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface flex items-center justify-center hover:bg-light-secondary-container dark:hover:bg-dark-primary-container shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">close</span>
          </button>
        </div>

        <div className="relative flex items-center mb-3 shrink-0">
          <span className="material-symbols-outlined absolute left-3.5 text-light-on-surface-variant dark:text-dark-on-surface-variant pointer-events-none" aria-hidden="true">
            search
          </span>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search moringa, turmeric, beetroot, ingredients..."
            className="w-full rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant pl-10 pr-4 py-2.5 font-body text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant/60 dark:placeholder:text-dark-on-surface-variant/60 focus:border-light-primary dark:focus:border-dark-primary focus:ring-2 focus:ring-light-primary/20 dark:focus:ring-dark-primary/25 focus:outline-none"
          />
        </div>

        <div className="overflow-y-auto flex-1 flex flex-col gap-2 min-h-0">
          {matches.length === 0 ? (
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant py-6 text-center">
              No matching botanicals found.
            </p>
          ) : (
            matches.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSelect(p)}
                className="w-full text-left flex items-center gap-3 p-2.5 rounded-md hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high transition-colors"
              >
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-11 h-14 object-contain rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container-high p-1 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
                    {p.name}
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                    {p.ingredients}
                  </p>
                </div>
                <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary tabular-nums shrink-0">
                  ${p.price.toFixed(2)}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
