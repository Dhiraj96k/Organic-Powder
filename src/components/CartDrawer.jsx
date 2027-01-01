import { useState } from 'react';
import { useStore } from '../context/StoreContext';

export default function CartDrawer() {
  const { cart, subtotal, isCartOpen, closeCart, updateCartQty } = useStore();
  const [showDemoMsg, setShowDemoMsg] = useState(false);

  if (!isCartOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeCart();
      }}
      className="fixed inset-0 z-50 flex justify-end bg-light-scrim/50 dark:bg-dark-surface-container-lowest/75 backdrop-blur-sm"
    >
      <div className="w-full max-w-md bg-light-surface-container-lowest/95 dark:bg-dark-surface-container/95 glass-surface h-[100dvh] flex flex-col p-4 sm:p-6 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-xl border-l overflow-y-auto">
        <div className="flex items-center justify-between pb-3.5 border-b border-light-outline-variant/40 dark:border-dark-outline-variant/60 shrink-0">
          <h2 id="cart-drawer-title" className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
            Your Shopping Bag
          </h2>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close shopping bag"
            className="w-9 h-9 rounded-full bg-light-surface-container dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface flex items-center justify-center hover:bg-light-secondary-container dark:hover:bg-dark-primary-container shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">close</span>
          </button>
        </div>

        <div className="py-4 flex-1 overflow-y-auto flex flex-col gap-3">
          {cart.length === 0 ? (
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant py-8 text-center">
              Your shopping bag is currently empty. Add an organic powder pouch to begin.
            </p>
          ) : (
            cart.map((item) => (
              <div
                key={item.cartKey}
                className="flex items-center gap-3 p-2.5 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant/40 dark:border-dark-outline-variant/60"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-14 sm:w-14 sm:h-16 object-contain rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container-high p-1 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
                    {item.name}
                  </p>
                  <p className="font-mono text-mono-md text-light-primary dark:text-dark-primary tabular-nums">
                    ${(item.price * item.qty).toFixed(2)}
                  </p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => updateCartQty(item.cartKey, -1)}
                    aria-label="Decrease quantity"
                    className="w-7 h-7 rounded-full bg-light-surface-container dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface flex items-center justify-center hover:bg-light-secondary-container dark:hover:bg-dark-primary-container"
                  >
                    -
                  </button>
                  <span className="font-mono text-mono-md w-6 text-center tabular-nums text-light-on-surface dark:text-dark-on-surface">
                    {item.qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateCartQty(item.cartKey, 1)}
                    aria-label="Increase quantity"
                    className="w-7 h-7 rounded-full bg-light-surface-container dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface flex items-center justify-center hover:bg-light-secondary-container dark:hover:bg-dark-primary-container"
                  >
                    +
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="pt-4 border-t border-light-outline-variant/40 dark:border-dark-outline-variant/60 flex flex-col gap-3 shrink-0">
          <div className="flex items-center justify-between gap-2">
            <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
              Estimated Subtotal
            </span>
            <span className="font-headline text-headline-sm text-light-primary dark:text-dark-primary tabular-nums">
              ${subtotal.toFixed(2)}
            </span>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Demo bag only — checkout and payment are not connected to a backend.
          </p>
          <button
            type="button"
            onClick={() => setShowDemoMsg(true)}
            className="w-full py-2.5 sm:py-3 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:bg-light-primary-container dark:hover:bg-dark-tertiary transition-colors"
          >
            Review Demo Order
          </button>
          {showDemoMsg && (
            <div
              role="status"
              className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant px-3.5 py-2 font-body text-body-sm text-light-primary dark:text-dark-primary"
            >
              Demo order summary ready! No payment was processed.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
