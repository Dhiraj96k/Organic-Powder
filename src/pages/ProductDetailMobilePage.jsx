import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { PRODUCTS, getPackOptions } from '../data/products';
import { useStore } from '../context/StoreContext';

export default function ProductDetailMobilePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useStore();

  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
  const [selectedPack, setSelectedPack] = useState('single');
  const [qty, setQty] = useState(1);
  const [activeThumb, setActiveThumb] = useState('pouch');

  useEffect(() => {
    setSelectedPack('single');
    setQty(1);
    setActiveThumb('pouch');
    document.title = `${product.name} — Mobile App | Organic Powers`;
  }, [product.id, product.name]);

  const packs = getPackOptions(product);
  const currentPack = packs.find((pk) => pk.id === selectedPack) || packs[0];
  const others = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  const mainImageSrc =
    activeThumb === 'harvest'
      ? '/images/story_harvest.jpg'
      : activeThumb === 'botanical'
        ? '/images/brand_botanicals.jpg'
        : product.image;

  const mainImageAlt =
    activeThumb === 'harvest'
      ? 'Stone-milled powder texture'
      : activeThumb === 'botanical'
        ? 'Fresh organic botanicals'
        : product.name;

  const handleSelectProduct = (nextId, scrollTop = false) => {
    navigate(`/mobile/product/${nextId}`);
    if (scrollTop) window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAdd = () => {
    addToCart(product.id, {
      packId: currentPack.id,
      label: currentPack.label,
      price: currentPack.price,
      qty,
    });
  };

  return (
    <div className="min-h-screen pb-24 flex flex-col">
      <Header compact />

      <main className="max-w-md w-full mx-auto flex-1">
        {/* Swipeable Botanical Switcher Strip */}
        <section className="border-b border-light-outline-variant/40 dark:border-dark-outline-variant/50 bg-light-surface-container-low/70 dark:bg-dark-surface-container-low/70">
          <div className="px-3.5 sm:px-gutter-md py-gutter-sm flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between gap-2 min-w-0">
              <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                {product.name}
              </span>
              <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary tabular-nums shrink-0">
                {product.batch}
              </span>
            </div>
            <div
              className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1"
              role="tablist"
              aria-label="Switch organic powder"
            >
              {PRODUCTS.map((p) => {
                const isCurrent = p.id === product.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    onClick={() => handleSelectProduct(p.id)}
                    className={`px-3 py-1.5 rounded-full font-label text-label-sm whitespace-nowrap transition-colors shrink-0 ${
                      isCurrent
                        ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                        : 'glass-surface border text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary'
                    }`}
                  >
                    {p.name.replace(' Powder', '').replace('Organic ', '')}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Primary Product Detail Hero */}
        <section className="py-5 px-3.5 sm:px-gutter-md bg-light-surface dark:bg-dark-surface transition-colors duration-surface-enter flex flex-col gap-5">
          <div className="flex flex-col gap-2.5">
            <div className="rounded-xl glass-surface border p-3.5 flex flex-col items-center justify-center relative overflow-hidden">
              <div className="w-full flex items-center justify-between gap-2 mb-2.5">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant/50 dark:border-dark-outline-variant/60 font-label text-label-sm text-light-primary dark:text-dark-primary">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">verified</span>
                  <span>Single-Origin Botanical</span>
                </span>
                <span className="font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums shrink-0">
                  {product.weight}
                </span>
              </div>
              <div className="w-full rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high p-3 flex items-center justify-center h-[clamp(180px,32svh,260px)]">
                <img
                  src={mainImageSrc}
                  alt={mainImageAlt}
                  className={`w-full h-full rounded-md ${
                    activeThumb === 'pouch' ? 'object-contain' : 'object-cover'
                  }`}
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                { key: 'pouch', label: 'Pouch', src: product.image, alt: 'Pouch front view', contain: true },
                { key: 'harvest', label: 'Texture', src: '/images/story_harvest.jpg', alt: 'Stone-milled powder texture', contain: false },
                { key: 'botanical', label: 'Botanicals', src: '/images/brand_botanicals.jpg', alt: 'Fresh botanical harvest', contain: false },
              ].map((thumb) => {
                const isActive = activeThumb === thumb.key;
                return (
                  <button
                    key={thumb.key}
                    type="button"
                    onClick={() => setActiveThumb(thumb.key)}
                    className={`rounded-lg glass-surface border p-1.5 flex flex-col items-center gap-1 transition-colors ${
                      isActive
                        ? 'ring-2 ring-light-primary dark:ring-dark-primary'
                        : 'hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high'
                    }`}
                  >
                    <img
                      src={thumb.src}
                      alt={thumb.alt}
                      className={`w-full h-14 rounded-sm ${
                        thumb.contain
                          ? 'object-contain bg-light-surface-container-low dark:bg-dark-surface-container-high p-1'
                          : 'object-cover'
                      }`}
                    />
                    <span
                      className={`font-label text-label-sm ${
                        isActive
                          ? 'text-light-on-surface dark:text-dark-on-surface'
                          : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                      }`}
                    >
                      {thumb.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant dark:text-dark-secondary">
                {product.origin} · {product.weight}
              </span>
              <h1 className="font-display text-display-md-mobile text-light-on-surface dark:text-dark-on-surface text-balance">
                {product.name}
              </h1>
              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                <span className="font-headline text-headline-lg-mobile text-light-primary dark:text-dark-primary tabular-nums">
                  ${currentPack.price.toFixed(2)}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant/50 dark:border-dark-outline-variant/60 font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  <span
                    className="material-symbols-outlined text-title-md text-light-primary dark:text-dark-primary"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    star
                  </span>
                  <span>{product.rating} ({product.reviews} sample reviews)</span>
                </span>
              </div>
            </div>

            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              {product.shortDesc}
            </p>

            {/* Stacked Pack Size Selector */}
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Select Pouch Size
              </span>
              <div className="flex flex-col gap-2">
                {packs.map((pk) => {
                  const isSelected = pk.id === selectedPack;
                  return (
                    <button
                      key={pk.id}
                      type="button"
                      onClick={() => setSelectedPack(pk.id)}
                      className={`w-full text-left rounded-lg p-3.5 glass-surface border flex items-center justify-between gap-2 transition-colors ${
                        isSelected
                          ? 'ring-2 ring-light-primary dark:ring-dark-primary bg-light-surface-container-low/70 dark:bg-dark-surface-container-high/70'
                          : 'hover:bg-light-surface-container-low/40 dark:hover:bg-dark-surface-container-high/40'
                      }`}
                    >
                      <div className="min-w-0">
                        <span className="block font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                          {pk.label}
                        </span>
                        <span className="block font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {pk.sub}
                        </span>
                      </div>
                      <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary tabular-nums shrink-0">
                        ${pk.price.toFixed(2)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Inline Quantity + Add */}
            <div className="flex items-center gap-2.5 pt-0.5">
              <div className="inline-flex items-center justify-between gap-2 px-3 py-1.5 rounded-full glass-surface border shrink-0">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-8 h-8 rounded-full bg-light-surface-container dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface flex items-center justify-center hover:bg-light-secondary-container dark:hover:bg-dark-primary-container transition-colors"
                >
                  -
                </button>
                <span className="font-mono text-mono-md w-5 text-center tabular-nums text-light-on-surface dark:text-dark-on-surface">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-8 h-8 rounded-full bg-light-surface-container dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface flex items-center justify-center hover:bg-light-secondary-container dark:hover:bg-dark-primary-container transition-colors"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 min-w-0 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg whitespace-nowrap hover:bg-light-primary-container dark:hover:bg-dark-tertiary transition-transform duration-state-change active:scale-95"
              >
                <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">shopping_bag</span>
                <span>Add — ${(currentPack.price * qty).toFixed(2)}</span>
              </button>
            </div>

            {/* 2x2 Quality Highlights */}
            <div className="grid grid-cols-2 gap-2 pt-0.5">
              {[
                { icon: 'eco', title: '100% Pure Botanical', desc: 'No fillers or flow agents' },
                { icon: 'thermostat', title: 'Low-Heat Milled', desc: 'Preserves natural color' },
                { icon: 'science', title: 'Batch Tested', desc: 'Moisture & identity checked' },
                { icon: 'recycling', title: 'Kraft Barrier Pouch', desc: 'Resealable zip closure' },
              ].map((h) => (
                <div key={h.title} className="rounded-lg glass-surface border p-3 flex flex-col gap-1">
                  <span className="w-8 h-8 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">{h.icon}</span>
                  </span>
                  <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface leading-snug">{h.title}</p>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">{h.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Ingredients & Nutritional Breakdown */}
        <section
          id="ingredients"
          className="py-8 px-3.5 sm:px-gutter-md bg-light-surface-container-low dark:bg-dark-surface-container-low transition-colors duration-surface-enter flex flex-col gap-5"
        >
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant dark:text-dark-secondary">
              Ingredient Transparency
            </span>
            <h2 className="font-headline text-headline-lg-mobile text-light-on-surface dark:text-dark-on-surface text-balance">
              What Is Inside Every Pouch
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              Full botanical specification and sample nutritional highlights per 5g serving. Editable placeholder reference values.
            </p>
          </div>

          <article className="rounded-lg glass-surface border p-4 flex flex-col gap-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                Botanical Profile
              </h3>
              <span className="px-2.5 py-1 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant/40 dark:border-dark-outline-variant/60 font-label text-label-sm text-light-primary dark:text-dark-primary">
                100% Single Ingredient
              </span>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              {product.fullIngredients}
            </p>

            <dl className="grid grid-cols-2 gap-3 pt-3 border-t border-light-outline-variant/40 dark:border-dark-outline-variant/50">
              <div>
                <dt className="font-label text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">Botanical Species</dt>
                <dd className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface italic pt-0.5">{product.species}</dd>
              </div>
              <div>
                <dt className="font-label text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">Plant Part Used</dt>
                <dd className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface pt-0.5">{product.plantPart}</dd>
              </div>
              <div>
                <dt className="font-label text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">Harvest &amp; Drying</dt>
                <dd className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface pt-0.5">{product.dryingMethod}</dd>
              </div>
              <div>
                <dt className="font-label text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">Milling &amp; Texture</dt>
                <dd className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface pt-0.5">{product.millingMethod}</dd>
              </div>
            </dl>

            <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low p-3 border border-light-outline-variant/40 dark:border-dark-outline-variant/50 flex items-start gap-2">
              <span className="material-symbols-outlined text-title-md text-light-primary dark:text-dark-primary shrink-0 mt-0.5" aria-hidden="true">inventory_2</span>
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Store in a cool, dry pantry away from direct sunlight. Reseal zip tightly after each scoop to protect natural aroma.
              </p>
            </div>
          </article>

          <article className="rounded-lg glass-surface border p-4 flex flex-col gap-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                Sample Nutritional Profile
              </h3>
              <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary tabular-nums shrink-0">
                Per 5g Serving
              </span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Naturally occurring plant nutrients (placeholder sample values; no medical or therapeutic claims).
            </p>

            <div className="divide-y divide-light-outline-variant/40 dark:divide-dark-outline-variant/50">
              {product.nutritionTable.map((row) => (
                <div key={row.label} className="py-2 flex items-center justify-between gap-2">
                  <span className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">{row.label}</span>
                  <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary tabular-nums shrink-0">{row.value}</span>
                </div>
              ))}
            </div>

            <div className="pt-2.5 border-t border-light-outline-variant/40 dark:border-dark-outline-variant/50 flex items-center justify-between gap-2">
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Allergens</span>
              <span className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface text-right">
                Naturally vegan, gluten-free, no added sugar
              </span>
            </div>
          </article>

          <div className="flex flex-col gap-2.5">
            {[
              {
                icon: 'agriculture',
                title: 'Regenerative Harvest',
                desc: 'Picked at peak seasonal maturity by partner farming cooperatives without synthetic pesticides.',
              },
              {
                icon: 'air',
                title: 'Low-Heat Dehydration',
                desc: 'Shade-dried or gently dehydrated to lock in vivid natural pigments and delicate plant aromatics.',
              },
              {
                icon: 'grain',
                title: 'Small-Batch Stone Milling',
                desc: 'Ground in cool batches for a silky texture that whisks cleanly into warm or cold beverages.',
              },
            ].map((step) => (
              <div key={step.title} className="rounded-lg glass-surface border p-3.5 flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">{step.icon}</span>
                </div>
                <div className="flex flex-col gap-0.5 min-w-0">
                  <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">{step.title}</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Culinary Rituals */}
        <section className="py-8 px-3.5 sm:px-gutter-md bg-light-surface dark:bg-dark-surface transition-colors duration-surface-enter flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant dark:text-dark-secondary">
              Everyday Culinary Use
            </span>
            <h2 className="font-headline text-headline-lg-mobile text-light-on-surface dark:text-dark-on-surface text-balance">
              How to Enjoy This Powder
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              {product.serving}
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            {product.rituals.map((r) => (
              <article key={r.title} className="rounded-lg glass-surface border p-4 flex flex-col gap-1.5">
                <span className="inline-flex self-start px-2.5 py-1 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant/40 dark:border-dark-outline-variant/60 font-mono text-mono-md text-light-primary dark:text-dark-primary tabular-nums">
                  {r.measure}
                </span>
                <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">{r.title}</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">{r.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Related Powders */}
        <section className="py-8 px-3.5 sm:px-gutter-md bg-light-surface-container dark:bg-dark-surface-container transition-colors duration-surface-enter flex flex-col gap-4">
          <div className="flex items-end justify-between gap-2">
            <div>
              <span className="inline-block font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant dark:text-dark-secondary mb-1">
                Pair With Your Pantry
              </span>
              <h2 className="font-headline text-headline-lg-mobile text-light-on-surface dark:text-dark-on-surface text-balance">
                More Powders
              </h2>
            </div>
            <Link
              to="/#products"
              className="inline-flex items-center gap-1 font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline whitespace-nowrap shrink-0"
            >
              <span>Full Collection</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
            </Link>
          </div>

          <div className="flex flex-col gap-3.5">
            {others.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                compact
                actionLabel="Inspect"
                showSampleTag={false}
                onInspect={() => handleSelectProduct(p.id, true)}
              />
            ))}
          </div>
        </section>
      </main>

      <Footer compact />

      {/* Sticky Mobile App Bottom Action Bar with safe-area support */}
      <div className="fixed bottom-0 inset-x-0 z-30 bg-light-surface-container-lowest/95 dark:bg-dark-surface-container/95 backdrop-blur-md border-t border-light-outline-variant/50 dark:border-dark-outline-variant/60 pb-[env(safe-area-inset-bottom)]">
        <div className="max-w-md mx-auto px-3.5 sm:px-gutter-md py-2.5 flex items-center justify-between gap-3">
          <div className="flex flex-col min-w-0">
            <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface truncate">
              {currentPack.label}
            </span>
            <span className="font-headline text-headline-sm text-light-primary dark:text-dark-primary tabular-nums">
              ${(currentPack.price * qty).toFixed(2)}
            </span>
          </div>
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg whitespace-nowrap hover:bg-light-primary-container dark:hover:bg-dark-tertiary transition-transform duration-state-change active:scale-95 shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">shopping_bag</span>
            <span>Add to Bag</span>
          </button>
        </div>
      </div>
    </div>
  );
}
