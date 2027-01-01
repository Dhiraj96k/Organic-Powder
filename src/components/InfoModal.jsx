import { INFO_COPY } from '../data/products';
import { useStore } from '../context/StoreContext';

export default function InfoModal() {
  const { infoKey, closeInfo } = useStore();

  if (!infoKey || !INFO_COPY[infoKey]) return null;
  const info = INFO_COPY[infoKey];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeInfo();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-light-scrim/50 dark:bg-dark-surface-container-lowest/75 backdrop-blur-sm overflow-y-auto"
    >
      <div className="w-full max-w-md rounded-lg bg-light-surface-container-lowest/95 dark:bg-dark-surface-container/95 glass-surface p-4 sm:p-6 shadow-xl border max-h-[calc(100svh-2rem)] overflow-y-auto">
        <div className="flex items-center justify-between gap-3 mb-3.5">
          <h2 id="info-modal-title" className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
            {info.title}
          </h2>
          <button
            type="button"
            onClick={closeInfo}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full bg-light-surface-container dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface flex items-center justify-center hover:bg-light-secondary-container dark:hover:bg-dark-primary-container shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">close</span>
          </button>
        </div>

        <div className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant flex flex-col gap-3">
          {info.type === 'orders' && (
            <>
              <p>Order history and live tracking are not connected to a backend in this frontend prototype.</p>
              <p className="text-body-sm">
                Sample Order #OP-1042 · Organic Moringa Powder (200g) · Status: Sample Preview
              </p>
            </>
          )}

          {info.type === 'login' && (
            <>
              <p>Member authentication is simulated for this frontend showcase—no credentials are sent or stored.</p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  closeInfo();
                }}
                className="flex flex-col gap-3"
              >
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface focus:border-light-primary dark:focus:border-dark-primary focus:ring-2 focus:ring-light-primary/20 dark:focus:ring-dark-primary/25 focus:outline-none"
                />
                <button
                  type="submit"
                  className="py-2.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:bg-light-primary-container dark:hover:bg-dark-tertiary transition-colors"
                >
                  Continue Demo
                </button>
              </form>
            </>
          )}

          {info.text && <p>{info.text}</p>}
        </div>
      </div>
    </div>
  );
}
