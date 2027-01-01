import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import PendulumHero from '../components/PendulumHero';
import ProductCard from '../components/ProductCard';
import { PRODUCTS, TESTIMONIALS } from '../data/products';
import { useStore } from '../context/StoreContext';

export default function LandingPage() {
  const { openQuickProduct } = useStore();
  const [contactSent, setContactSent] = useState(false);
  const storyImgRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    document.title = 'Organic Powers — Pure Botanical & Superfood Powders';
  }, []);

  useEffect(() => {
    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
      }
    }
  }, [location.hash]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const onScroll = () => {
      const el = storyImgRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const centerOffset = (rect.top + rect.height / 2 - window.innerHeight / 2) * -0.04;
      const clamped = Math.max(-18, Math.min(18, centerOffset));
      el.style.transform = `translate3d(0, ${clamped}px, 0) scale(1.04)`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setContactSent(true);
    e.target.reset();
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Pendulum Arc */}
        <PendulumHero />

        {/* Brand Introduction */}
        <section
          id="about"
          className="reveal-section section-band section-viewport-fit bg-light-surface-container-low dark:bg-dark-surface-container-low transition-colors duration-surface-enter"
        >
          <div className="max-w-site w-full mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden shadow-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/30 dark:border-dark-outline-variant/40 aspect-[4/3] max-h-[min(440px,58svh)] w-full">
                <img
                  src="/images/brand_botanicals.jpg"
                  alt="Freshly harvested organic green botanical leaves and apothecary jars on a warm timber table"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6 flex flex-col gap-4 lg:gap-5">
              <div>
                <span className="inline-block font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant dark:text-dark-secondary mb-2">
                  Our Philosophy
                </span>
                <h2 className="font-display text-display-md text-light-on-surface dark:text-dark-on-surface text-balance">
                  Honest Botanicals, Left Unaltered.
                </h2>
              </div>
              <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
                Organic Powers began with a quiet kitchen ritual: sourcing single-origin roots, leaves, and berries directly from regenerative growers and milling them at low temperatures to preserve their natural color, aroma, and culinary character.
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
                Every pouch holds one pure botanical ingredient—never diluted with fillers, flow agents, or synthetic flavorings. From vibrant morning moringa to golden heirloom turmeric, our powders are crafted for everyday kitchens.
              </p>
              <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-4 border-t border-light-outline-variant/40 dark:border-dark-outline-variant/40">
                <div>
                  <span className="block font-headline text-headline-md text-light-primary dark:text-dark-primary tabular-nums">
                    100%
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Single-ingredient purity
                  </span>
                </div>
                <div>
                  <span className="block font-headline text-headline-md text-light-primary dark:text-dark-primary tabular-nums">
                    6
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Signature harvests
                  </span>
                </div>
                <div>
                  <span className="block font-headline text-headline-md text-light-primary dark:text-dark-primary tabular-nums">
                    Small-Batch
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Stone-milled weekly
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="reveal-section section-band section-viewport-fit bg-light-surface dark:bg-dark-surface transition-colors duration-surface-enter">
          <div className="max-w-site w-full mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6 lg:mb-8">
              <div className="max-w-xl">
                <span className="inline-block font-label text-label-sm uppercase tracking-wider text-light-secondary dark:text-dark-secondary mb-1.5">
                  Why Choose Us
                </span>
                <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                  Crafted with Care from Soil to Pouch
                </h2>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-md text-pretty">
                Five commitments guide every harvest we bring to your pantry.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-6 gap-4 lg:gap-5 items-stretch">
              <article className="md:col-span-3 rounded-lg bg-light-primary dark:bg-dark-primary-container text-light-on-primary dark:text-dark-on-primary-container p-5 lg:p-7 flex flex-col justify-between gap-4">
                <div className="w-10 h-10 lg:w-11 lg:h-11 rounded-full bg-light-primary-container dark:bg-dark-surface text-lime-accent flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">psychiatry</span>
                </div>
                <div>
                  <h3 className="font-headline text-headline-sm mb-1.5">
                    Naturally Sourced Ingredients
                  </h3>
                  <p className="font-body text-body-md text-light-on-primary-container dark:text-dark-on-primary-container text-pretty">
                    Grown in mineral-rich soil by partner cooperatives and harvested at peak seasonal maturity without synthetic pesticides.
                  </p>
                </div>
              </article>

              <article className="md:col-span-3 rounded-lg glass-surface border p-5 lg:p-7 flex flex-col justify-between gap-4">
                <div className="w-10 h-10 lg:w-11 lg:h-11 rounded-full bg-light-secondary-container dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">verified</span>
                </div>
                <div>
                  <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface mb-1.5">
                    Quality Focused
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    Every batch is tested for moisture, particle fineness, and botanical identity before sealing so flavor and color stay true.
                  </p>
                </div>
              </article>

              <article className="md:col-span-2 rounded-lg glass-surface border p-5 flex flex-col gap-3">
                <div className="w-10 h-10 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">spa</span>
                </div>
                <div>
                  <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface mb-1">
                    No Artificial Additives
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    Verified free from artificial colors, preservatives, sweeteners, or anti-caking agents.
                  </p>
                </div>
              </article>

              <article className="md:col-span-2 rounded-lg glass-surface border p-5 flex flex-col gap-3">
                <div className="w-10 h-10 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">filter_vintage</span>
                </div>
                <div>
                  <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface mb-1">
                    Carefully Selected Products
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    A focused collection of six foundational botanicals chosen for daily culinary versatility.
                  </p>
                </div>
              </article>

              <article className="md:col-span-2 rounded-lg glass-surface border p-5 flex flex-col gap-3">
                <div className="w-10 h-10 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">recycling</span>
                </div>
                <div>
                  <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface mb-1">
                    Sustainable Packaging
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    Verified recyclable kraft-barrier pouches with resealable zip closures to lock in freshness.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Explore Our Products */}
        <section
          id="products"
          className="reveal-section section-band-compact section-viewport-fit bg-light-surface-container-low dark:bg-dark-surface-container-low transition-colors duration-surface-enter"
        >
          <div className="max-w-site w-full mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 sm:gap-4 mb-5 lg:mb-6">
              <div>
                <span className="inline-block font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant dark:text-dark-secondary mb-1">
                  The Pantry Collection
                </span>
                <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                  Explore Our Organic Powders
                </h2>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-md text-pretty">
                Add single pouches to your bag or inspect each botanical's origin and serving notes.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5 items-stretch">
              {PRODUCTS.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  actionLabel="View Details"
                  onInspect={() => openQuickProduct(product)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Our Story with Subtle Parallax */}
        <section
          id="story"
          className="reveal-section section-band section-viewport-fit bg-light-surface dark:bg-dark-surface overflow-x-clip transition-colors duration-surface-enter"
        >
          <div className="max-w-site w-full mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className="lg:col-span-5 flex flex-col gap-4 lg:gap-5 order-2 lg:order-1">
              <div>
                <span className="inline-block font-label text-label-sm uppercase tracking-wider text-light-secondary dark:text-dark-secondary mb-1.5">
                  Our Story
                </span>
                <h2 className="font-display text-display-md text-light-on-surface dark:text-dark-on-surface text-balance">
                  Slow-Milled for Everyday Rituals
                </h2>
              </div>
              <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                High-speed industrial grinding scorches delicate botanicals. We partner with small-scale mills that shade-dry leaves in gentle airflow and stone-grind roots in cool batches.
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                The result is a silky, vivid powder that whisks effortlessly into warm oat milk, morning smoothies, dressings, and baked goods—preserving the true character of the plant.
              </p>
              <div className="pt-1">
                <a
                  href="#products"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:bg-light-primary-container dark:hover:bg-dark-tertiary transition-colors duration-state-change"
                >
                  Browse All Powders
                </a>
              </div>
            </div>
            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="rounded-xl overflow-hidden shadow-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/40 dark:border-dark-outline-variant/50 aspect-[4/3] max-h-[min(460px,58svh)] w-full">
                <img
                  ref={storyImgRef}
                  src="/images/story_harvest.jpg"
                  alt="Ceramic bowls of organic moringa, turmeric, and beetroot powders on warm linen with fresh leaves"
                  className="w-full h-full object-cover transition-transform duration-arc-swing ease-arc-swing"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="reveal-section section-band section-viewport-fit bg-light-surface-container dark:bg-dark-surface-container transition-colors duration-surface-enter">
          <div className="max-w-site w-full mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6 lg:mb-8">
              <div>
                <span className="inline-block font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant dark:text-dark-secondary mb-1.5">
                  Community Notes (Sample Reviews)
                </span>
                <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                  Loved in Daily Kitchens
                </h2>
              </div>
              <span className="inline-flex self-start md:self-auto items-center gap-gutter-xs px-3 py-1 rounded-full glass-surface border font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Sample placeholder testimonials
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 items-stretch">
              {TESTIMONIALS.map((item) => (
                <article
                  key={item.author}
                  className="rounded-lg glass-surface border p-5 lg:p-6 flex flex-col justify-between gap-4"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5 text-light-primary dark:text-dark-primary" aria-label="5 out of 5 stars">
                        {[0, 1, 2, 3, 4].map((star) => (
                          <span
                            key={star}
                            className="material-symbols-outlined text-title-md"
                            style={{ fontVariationSettings: "'FILL' 1" }}
                            aria-hidden="true"
                          >
                            star
                          </span>
                        ))}
                      </div>
                      <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        Sample
                      </span>
                    </div>
                    <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface text-pretty">
                      "{item.quote}"
                    </p>
                  </div>
                  <footer className="pt-3 border-t border-light-outline-variant/30 dark:border-dark-outline-variant/60">
                    <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      {item.author}
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {item.meta}
                    </p>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="reveal-section section-band section-viewport-fit bg-light-surface dark:bg-dark-surface transition-colors duration-surface-enter"
        >
          <div className="max-w-site w-full mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            <div className="lg:col-span-5 flex flex-col gap-4 lg:gap-5">
              <div>
                <span className="inline-block font-label text-label-sm uppercase tracking-wider text-light-secondary dark:text-dark-secondary mb-1.5">
                  Get in Touch
                </span>
                <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                  Questions About Our Harvests?
                </h2>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                Reach out for wholesale inquiries, ingredient sourcing details, or pantry recommendations.
              </p>

              <div className="flex flex-col gap-3 pt-1">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-10 h-10 rounded-full glass-surface border flex items-center justify-center text-light-primary dark:text-dark-primary shrink-0">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">mail</span>
                  </span>
                  <div className="min-w-0">
                    <span className="block font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Email (Placeholder)
                    </span>
                    <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface break-all">
                      hello@organicpowers.store
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-10 h-10 rounded-full glass-surface border flex items-center justify-center text-light-primary dark:text-dark-primary shrink-0">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">location_on</span>
                  </span>
                  <div className="min-w-0">
                    <span className="block font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Studio &amp; Pantry (Placeholder)
                    </span>
                    <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                      418 Botanical Way, Portland, OR
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                {['Instagram', 'Pinterest', 'YouTube'].map((network) => (
                  <a
                    key={network}
                    href="#contact"
                    aria-label={`${network} placeholder`}
                    className="px-4 py-1.5 rounded-full glass-surface border font-label text-label-sm text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors"
                  >
                    {network}
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleContactSubmit}
                className="rounded-lg glass-surface border p-5 sm:p-6 lg:p-7 flex flex-col gap-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                      Full name
                    </span>
                    <input
                      type="text"
                      required
                      placeholder="Elena Vance"
                      className="w-full rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant px-3.5 py-2.5 font-body text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant/60 dark:placeholder:text-dark-on-surface-variant/60 focus:border-light-primary dark:focus:border-dark-primary focus:ring-2 focus:ring-light-primary/20 dark:focus:ring-dark-primary/25 focus:outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                      Email address
                    </span>
                    <div className="relative flex items-center">
                      <span
                        className="material-symbols-outlined absolute left-3.5 text-light-on-surface-variant dark:text-dark-on-surface-variant pointer-events-none"
                        aria-hidden="true"
                      >
                        mail
                      </span>
                      <input
                        type="email"
                        required
                        placeholder="you@example.com"
                        inputMode="email"
                        className="w-full rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant pl-10 pr-3.5 py-2.5 font-body text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant/60 dark:placeholder:text-dark-on-surface-variant/60 focus:border-light-primary dark:focus:border-dark-primary focus:ring-2 focus:ring-light-primary/20 dark:focus:ring-dark-primary/25 focus:outline-none"
                      />
                    </div>
                  </label>
                </div>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                    Message
                  </span>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us which organic powder you are curious about..."
                    className="w-full rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant px-3.5 py-2.5 font-body text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant/60 dark:placeholder:text-dark-on-surface-variant/60 focus:border-light-primary dark:focus:border-dark-primary focus:ring-2 focus:ring-light-primary/20 dark:focus:ring-dark-primary/25 focus:outline-none"
                  />
                </label>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Frontend prototype form — no live backend connected.
                  </span>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-2.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg whitespace-nowrap hover:bg-light-primary-container dark:hover:bg-dark-tertiary transition-transform duration-state-change active:scale-95"
                  >
                    Send Enquiry
                  </button>
                </div>

                {contactSent && (
                  <div
                    role="status"
                    className="rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-gutter-md py-2.5 font-body text-body-sm"
                  >
                    Thank you! Your sample enquiry has been recorded in this frontend preview.
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
