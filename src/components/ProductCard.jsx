import { useStore } from '../context/StoreContext';

export default function ProductCard({
  product,
  actionLabel = 'View Details',
  onInspect,
  compact = false,
  showSampleTag = true,
}) {
  const { addToCart } = useStore();

  return (
    <article
      className={`h-full min-w-0 rounded-lg glass-surface border ${
        compact ? 'p-3.5 sm:p-4 gap-2.5' : 'p-3.5 sm:p-4 lg:p-5 gap-3'
      } flex flex-col transition-transform duration-state-change hover:-translate-y-1`}
    >
      <div className="flex flex-col gap-2.5 min-w-0">
        <div
          className={`w-full rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-high p-2.5 sm:p-3 flex items-center justify-center ${
            compact ? 'h-[clamp(112px,18svh,148px)]' : 'h-[clamp(116px,17svh,168px)]'
          }`}
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain rounded-sm"
          />
        </div>

        <header className="flex items-start justify-between gap-2 min-w-0">
          <div className="min-w-0">
            <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface leading-snug">
              {product.name}
            </h3>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {product.weight} · ★ {product.rating}
              {showSampleTag ? ` (${product.reviews} sample)` : ''}
            </p>
          </div>
          <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary tabular-nums shrink-0 pt-0.5">
            ${product.price.toFixed(2)}
          </span>
        </header>

        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty line-clamp-2">
          {product.shortDesc}
        </p>
      </div>

      <footer className="mt-auto flex items-center gap-2 pt-1.5">
        <button
          type="button"
          onClick={() => addToCart(product.id)}
          className="flex-1 min-w-0 inline-flex items-center justify-center gap-1 px-3 py-2 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-sm sm:text-label-lg whitespace-nowrap hover:bg-light-primary-container dark:hover:bg-dark-tertiary transition-colors duration-state-change"
        >
          Add to Cart
        </button>
        <button
          type="button"
          onClick={onInspect}
          className="shrink-0 inline-flex items-center justify-center px-3 sm:px-4 py-2 rounded-full bg-light-surface-container dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface font-label text-label-sm sm:text-label-lg whitespace-nowrap hover:bg-light-secondary-container dark:hover:bg-dark-primary-container transition-colors duration-state-change"
        >
          {actionLabel}
        </button>
      </footer>
    </article>
  );
}
