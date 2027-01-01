import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function ProductModal() {
  const { quickProduct, closeQuickProduct, addToCart } = useStore();

  if (!quickProduct) return null;

  const p = quickProduct;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeQuickProduct();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-light-scrim/50 dark:bg-dark-surface-container-lowest/75 backdrop-blur-sm overflow-y-auto"
    >
      <div className="w-full max-w-2xl rounded-lg bg-light-surface-container-lowest/95 dark:bg-dark-surface-container/95 glass-surface p-4 sm:p-6 shadow-xl border max-h-[calc(100svh-1.5rem)] overflow-y-auto">
        <div className="flex items-start justify-between gap-3 mb-3.5">
          <div className="min-w-0">
            <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary dark:text-dark-secondary">
              {p.origin}
            </span>
            <h2 id="product-modal-title" className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              {p.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeQuickProduct}
            aria-label="Close product details"
            className="w-9 h-9 rounded-full bg-light-surface-container dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface flex items-center justify-center hover:bg-light-secondary-container dark:hover:bg-dark-primary-container shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">close</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-center">
          <div className="md:col-span-5 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high p-3.5 flex items-center justify-center h-[clamp(160px,30svh,260px)]">
            <img src={p.image} alt={p.name} className="w-full h-full object-contain rounded-md" />
          </div>
          <div className="md:col-span-7 flex flex-col gap-3 min-w-0">
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              {p.shortDesc}
            </p>
            <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low p-3 flex flex-col gap-2 border border-light-outline-variant/30 dark:border-dark-outline-variant/40">
              <div>
                <span className="block font-label text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Main Ingredients
                </span>
                <span className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">
                  {p.ingredients}
                </span>
              </div>
              <div>
                <span className="block font-label text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Nutritional Highlights
                </span>
                <span className="font-body text-body-sm text-light-primary dark:text-dark-primary">
                  {p.nutrition}
                </span>
              </div>
              <div>
                <span className="block font-label text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Suggested Culinary Use
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {p.serving}
                </span>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <span className="font-headline text-headline-md text-light-primary dark:text-dark-primary tabular-nums">
                ${p.price.toFixed(2)}
              </span>
              <button
                type="button"
                onClick={() => {
                  closeQuickProduct();
                  addToCart(p.id);
                }}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg whitespace-nowrap hover:bg-light-primary-container dark:hover:bg-dark-tertiary transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">shopping_bag</span>
                <span>Add to Cart</span>
              </button>
            </div>
            <Link
              to={`/product/${p.id}`}
              onClick={closeQuickProduct}
              className="inline-flex items-center gap-1 font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline pt-0.5"
            >
              <span>View Full Ingredients &amp; Sourcing Page</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
