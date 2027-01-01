import { useEffect, useRef, useState } from 'react';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';

export default function PendulumHero() {
  const { addToCart, openQuickProduct } = useStore();
  const [activeIndex, setActiveIndex] = useState(0);
  const [stageWidth, setStageWidth] = useState(1100);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const dragStartX = useRef(null);
  const wheelLock = useRef(false);
  const stageRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);

    const el = stageRef.current;
    if (!el) return undefined;

    const updateWidth = () => {
      if (el) setStageWidth(el.clientWidth || window.innerWidth);
    };
    updateWidth();

    let ro;
    if ('ResizeObserver' in window) {
      ro = new ResizeObserver((entries) => {
        for (const entry of entries) {
          setStageWidth(entry.contentRect.width);
        }
      });
      ro.observe(el);
    } else {
      window.addEventListener('resize', updateWidth);
    }

    return () => {
      if (ro) ro.disconnect();
      else window.removeEventListener('resize', updateWidth);
    };
  }, []);

  const total = PRODUCTS.length;
  const setActive = (idx) => {
    setActiveIndex(((idx % total) + total) % total);
  };

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return undefined;
    const onWheel = (e) => {
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(delta) < 15) return;
      e.preventDefault();
      if (wheelLock.current) return;
      wheelLock.current = true;
      setActiveIndex((prev) => ((prev + (delta > 0 ? 1 : -1)) % total + total) % total);
      setTimeout(() => {
        wheelLock.current = false;
      }, 320);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [total]);

  const handlePointerDown = (e) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (dragStartX.current === null) return;
    const deltaX = e.clientX - dragStartX.current;
    if (Math.abs(deltaX) > 40) {
      setActive(deltaX < 0 ? activeIndex + 1 : activeIndex - 1);
    }
    dragStartX.current = null;
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActive(activeIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActive(activeIndex - 1);
    }
  };

  const active = PRODUCTS[activeIndex];

  // Dynamically compute arc spacing and visible count from actual container width
  const isNarrow = stageWidth < 520;
  const isTablet = stageWidth >= 520 && stageWidth < 900;
  const maxVisibleOffset = isNarrow ? 1 : 2;
  const cardWidth = isNarrow
    ? Math.max(112, Math.min(152, stageWidth * 0.42))
    : isTablet
      ? Math.max(140, Math.min(176, stageWidth * 0.22))
      : Math.max(160, Math.min(200, stageWidth * 0.165));
  const cardHeight = cardWidth * 1.32;
  const xStep = isNarrow
    ? Math.max(108, (stageWidth - cardWidth * 0.72) * 0.46)
    : isTablet
      ? Math.min(185, (stageWidth - cardWidth) / 4.2)
      : Math.min(225, (stageWidth - cardWidth) / 4.4);
  const yDrop = isNarrow ? 8 : isTablet ? 9 : 10;
  const maxRotate = isNarrow ? 5.5 : 7;

  return (
    <section
      id="home"
      className="hero-viewport-fit relative overflow-x-clip bg-light-surface dark:bg-dark-surface py-5 sm:py-6 lg:py-8 border-b border-light-outline-variant/30 dark:border-dark-outline-variant/40 transition-colors duration-surface-enter"
    >
      <div className="max-w-site w-full mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-3 sm:gap-4 lg:gap-5">
        {/* Editorial Top Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 sm:gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-gutter-sm px-3 py-1 rounded-full glass-surface border text-light-primary dark:text-dark-primary mb-2">
              <span className="w-2 h-2 rounded-full bg-lime-accent shrink-0" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase tracking-wider">
                Single-Origin Botanicals · Small Batch Milled
              </span>
            </div>
            <h1 className="font-display text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
              Pure Earth Powders, Suspended in Balance.
            </h1>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-xs lg:max-w-sm text-pretty">
            Drag, scroll, or step along the botanical arc to inspect each shade-dried superfood pouch.
          </p>
        </div>

        {/* Pendulum Arc Stage */}
        <div className="relative">
          <div
            className="pointer-events-none absolute inset-x-0 top-2 flex justify-center opacity-40"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 900 200"
              className="w-full max-w-4xl h-[clamp(110px,22svh,180px)] text-light-outline-variant dark:text-dark-outline-variant"
              fill="none"
            >
              <path
                d="M 40 20 Q 450 200 860 20"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeDasharray="5 6"
              />
              <circle cx="450" cy="110" r="4" fill="currentColor" />
            </svg>
          </div>

          <div
            ref={stageRef}
            tabIndex={0}
            role="region"
            aria-label="Interactive organic powder pouch showcase. Drag, scroll, or use arrow keys to switch products."
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerLeave={() => {
              dragStartX.current = null;
            }}
            onKeyDown={handleKeyDown}
            className="relative w-full h-[clamp(230px,33svh,345px)] flex items-center justify-center overflow-hidden cursor-grab active:cursor-grabbing touch-pan-y select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary rounded-lg"
          >
            {PRODUCTS.map((product, idx) => {
              let offset = idx - activeIndex;
              if (offset > total / 2) offset -= total;
              if (offset < -total / 2) offset += total;
              const absOffset = Math.abs(offset);
              const visible = absOffset <= maxVisibleOffset;

              const translateX = offset * xStep;
              const translateY = absOffset * absOffset * yDrop - (offset === 0 ? 6 : 0);
              const rotateZ = offset * maxRotate;
              const scale = offset === 0 ? 1.04 : Math.max(0.68, 1 - absOffset * 0.17);
              const opacity = visible ? (offset === 0 ? 1 : Math.max(0.42, 1 - absOffset * 0.28)) : 0;
              const zIndex = 30 - absOffset * 5;

              return (
                <button
                  key={product.id}
                  type="button"
                  aria-label={`Select ${product.name}`}
                  onClick={() => {
                    if (idx !== activeIndex) {
                      setActive(idx);
                    } else {
                      openQuickProduct(product);
                    }
                  }}
                  style={{
                    transform: `translate3d(${translateX}px, ${translateY}px, 0) rotate(${rotateZ}deg) scale(${scale})`,
                    opacity,
                    zIndex,
                    pointerEvents: visible ? 'auto' : 'none',
                  }}
                  className="arc-card absolute flex flex-col items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary rounded-lg"
                >
                  <div
                    className={`relative flex items-center justify-center ${
                      offset === 0 && !prefersReducedMotion ? 'animate-pouch-float' : ''
                    }`}
                  >
                    <div
                      style={{ opacity: offset === 0 ? 1 : 0 }}
                      className="arc-glow absolute -inset-2.5 rounded-full bg-lime-accent/25 dark:bg-dark-primary/20 transition-opacity duration-arc-swing pointer-events-none"
                    />
                    <img
                      src={product.image}
                      alt={product.name}
                      draggable={false}
                      style={{
                        width: `${Math.round(cardWidth)}px`,
                        height: `${Math.round(Math.min(cardHeight, 270))}px`,
                      }}
                      className="object-contain rounded-lg glass-surface border p-1.5 sm:p-2 max-h-[25.5svh]"
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Navigation Arrows + Arc Dots */}
          <div className="flex items-center justify-center gap-4 sm:gap-gutter-lg mt-2">
            <button
              type="button"
              onClick={() => setActive(activeIndex - 1)}
              aria-label="Previous organic powder"
              className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full glass-surface border text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
            >
              <span className="material-symbols-outlined text-title-md sm:text-title-lg" aria-hidden="true">arrow_back</span>
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Select product">
              {PRODUCTS.map((product, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={product.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={product.name}
                    onClick={() => setActive(idx)}
                    className={
                      isActive
                        ? 'w-7 h-2.5 rounded-full bg-light-primary dark:bg-dark-primary transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary'
                        : 'w-2.5 h-2.5 rounded-full bg-light-outline-variant dark:bg-dark-outline-variant hover:bg-light-secondary dark:hover:bg-dark-secondary transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary'
                    }
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setActive(activeIndex + 1)}
              aria-label="Next organic powder"
              className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full glass-surface border text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
            >
              <span className="material-symbols-outlined text-title-md sm:text-title-lg" aria-hidden="true">arrow_forward</span>
            </button>
          </div>
        </div>

        {/* Active Product Dynamic Details Panel */}
        <div className="glass-surface border rounded-lg p-4 sm:p-5 lg:p-6 transition-colors duration-surface-enter">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center">
            <div className="lg:col-span-5 flex flex-col gap-1.5 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary dark:text-dark-secondary">
                  {active.origin}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-lime-accent shrink-0" aria-hidden="true" />
                <span className="font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  {active.weight}
                </span>
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface text-balance">
                {active.name}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                {active.shortDesc}
              </p>
            </div>

            <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 border-t lg:border-t-0 lg:border-l border-light-outline-variant/40 dark:border-dark-outline-variant/40 pt-3 lg:pt-0 lg:pl-5 min-w-0">
              <div>
                <span className="block font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant dark:text-dark-on-surface-variant mb-0.5">
                  Main Ingredients
                </span>
                <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                  {active.ingredients}
                </p>
              </div>
              <div>
                <span className="block font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant dark:text-dark-on-surface-variant mb-0.5">
                  Key Nutritional Highlights
                </span>
                <p className="font-body text-body-sm text-light-primary dark:text-dark-primary">
                  {active.nutrition}
                </p>
              </div>
            </div>

            <div className="lg:col-span-3 flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-3 border-t lg:border-t-0 lg:border-l border-light-outline-variant/40 dark:border-dark-outline-variant/40 pt-3 lg:pt-0 lg:pl-5">
              <div className="text-left lg:text-right">
                <span className="block font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Pouch Price
                </span>
                <span className="font-headline text-headline-md text-light-primary dark:text-dark-primary tabular-nums">
                  ${active.price.toFixed(2)}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto lg:w-full justify-start sm:justify-end">
                <button
                  type="button"
                  onClick={() => openQuickProduct(active)}
                  className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg whitespace-nowrap hover:bg-light-secondary-container dark:hover:bg-dark-surface-container-highest transition-colors duration-state-change"
                >
                  View Product
                </button>
                <button
                  type="button"
                  onClick={() => addToCart(active.id)}
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg whitespace-nowrap hover:bg-light-primary-container dark:hover:bg-dark-tertiary transition-transform duration-state-change active:scale-95"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">shopping_bag</span>
                  <span>Shop Now</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
