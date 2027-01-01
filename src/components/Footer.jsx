import { useLocation, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function Footer({ compact = false }) {
  const { openInfo } = useStore();
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionLink = (e, hash) => {
    e.preventDefault();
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
      <footer className="max-w-md w-full mx-auto bg-light-primary dark:bg-dark-surface-container-lowest text-light-on-primary dark:text-dark-on-surface px-4 sm:px-gutter-md pt-gutter-xl pb-28 border-t border-transparent dark:border-dark-outline-variant/60 transition-colors duration-surface-enter">
        <div className="flex flex-col gap-gutter-md pb-gutter-lg border-b border-light-primary-container dark:border-dark-outline-variant/60">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-8 h-8 rounded-full bg-light-primary-container dark:bg-dark-surface-container-high text-lime-accent dark:text-dark-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">eco</span>
            </span>
            <span className="font-headline text-title-md tracking-wide">ORGANIC POWERS</span>
          </div>
          <p className="font-body text-body-sm text-light-on-primary-container dark:text-dark-on-surface-variant text-pretty">
            Single-origin organic superfood and botanical powders, stone-milled in small batches for everyday nourishment.
          </p>
          <div className="flex items-center gap-gutter-sm">
            <a href="/#contact" onClick={(e) => handleSectionLink(e, '#contact')} aria-label="Instagram" className="w-9 h-9 rounded-full bg-light-primary-container dark:bg-dark-surface-container-high text-light-on-primary dark:text-dark-on-surface flex items-center justify-center hover:text-lime-accent dark:hover:text-dark-primary transition-colors">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">photo_camera</span>
            </a>
            <a href="/#contact" onClick={(e) => handleSectionLink(e, '#contact')} aria-label="Share" className="w-9 h-9 rounded-full bg-light-primary-container dark:bg-dark-surface-container-high text-light-on-primary dark:text-dark-on-surface flex items-center justify-center hover:text-lime-accent dark:hover:text-dark-primary transition-colors">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">share</span>
            </a>
            <a href="/#contact" onClick={(e) => handleSectionLink(e, '#contact')} aria-label="Email" className="w-9 h-9 rounded-full bg-light-primary-container dark:bg-dark-surface-container-high text-light-on-primary dark:text-dark-on-surface flex items-center justify-center hover:text-lime-accent dark:hover:text-dark-primary transition-colors">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">mail</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-gutter-md py-gutter-lg border-b border-light-primary-container dark:border-dark-outline-variant/60">
          <div className="flex flex-col gap-gutter-xs">
            <h3 className="font-label text-label-sm uppercase tracking-wider text-lime-accent dark:text-dark-primary">Quick Links</h3>
            <a href="/#home" onClick={(e) => handleSectionLink(e, '#home')} className="font-body text-body-sm text-light-on-primary-container dark:text-dark-on-surface-variant">Home</a>
            <a href="/#about" onClick={(e) => handleSectionLink(e, '#about')} className="font-body text-body-sm text-light-on-primary-container dark:text-dark-on-surface-variant">About</a>
            <a href="/#products" onClick={(e) => handleSectionLink(e, '#products')} className="font-body text-body-sm text-light-on-primary-container dark:text-dark-on-surface-variant">Products</a>
            <a href="/#story" onClick={(e) => handleSectionLink(e, '#story')} className="font-body text-body-sm text-light-on-primary-container dark:text-dark-on-surface-variant">Our Story</a>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h3 className="font-label text-label-sm uppercase tracking-wider text-lime-accent dark:text-dark-primary">Support</h3>
            <button type="button" onClick={() => openInfo('orders')} className="text-left font-body text-body-sm text-light-on-primary-container dark:text-dark-on-surface-variant">Order Status (Demo)</button>
            <a href="/#contact" onClick={(e) => handleSectionLink(e, '#contact')} className="font-body text-body-sm text-light-on-primary-container dark:text-dark-on-surface-variant">Contact Us</a>
            <button type="button" onClick={() => openInfo('privacy')} className="text-left font-body text-body-sm text-light-on-primary-container dark:text-dark-on-surface-variant">Privacy Policy</button>
            <button type="button" onClick={() => openInfo('terms')} className="text-left font-body text-body-sm text-light-on-primary-container dark:text-dark-on-surface-variant">Terms &amp; Conditions</button>
          </div>
        </div>

        <div className="pt-gutter-md flex flex-col gap-1">
          <p className="font-body text-body-sm text-light-on-primary-container dark:text-dark-on-surface-variant">
            &copy; 2026 Organic Powers. Interactive frontend prototype.
          </p>
          <p className="font-label text-label-sm text-lime-accent dark:text-dark-primary">
            Pure Botanical Craft
          </p>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-light-primary dark:bg-dark-surface-container-lowest text-light-on-primary dark:text-dark-on-surface section-band border-t border-transparent dark:border-dark-outline-variant/60 transition-colors duration-surface-enter">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl pb-gutter-lg border-b border-light-primary-container dark:border-dark-outline-variant/60">
          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-9 h-9 rounded-full bg-light-primary-container dark:bg-dark-surface-container-high text-lime-accent dark:text-dark-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">eco</span>
              </span>
              <span className="font-headline text-title-lg tracking-wide">ORGANIC POWERS</span>
            </div>
            <p className="font-body text-body-sm text-light-on-primary-container dark:text-dark-on-surface-variant max-w-xs text-pretty">
              Single-origin organic superfood and botanical powders, stone-milled in small batches for everyday nourishment.
            </p>
            <div className="flex items-center gap-gutter-sm pt-gutter-xs">
              <a href="/#contact" onClick={(e) => handleSectionLink(e, '#contact')} aria-label="Instagram" className="w-9 h-9 rounded-full bg-light-primary-container dark:bg-dark-surface-container-high text-light-on-primary dark:text-dark-on-surface flex items-center justify-center hover:text-lime-accent dark:hover:text-dark-primary transition-colors">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">photo_camera</span>
              </a>
              <a href="/#contact" onClick={(e) => handleSectionLink(e, '#contact')} aria-label="Share" className="w-9 h-9 rounded-full bg-light-primary-container dark:bg-dark-surface-container-high text-light-on-primary dark:text-dark-on-surface flex items-center justify-center hover:text-lime-accent dark:hover:text-dark-primary transition-colors">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">share</span>
              </a>
              <a href="/#contact" onClick={(e) => handleSectionLink(e, '#contact')} aria-label="Email" className="w-9 h-9 rounded-full bg-light-primary-container dark:bg-dark-surface-container-high text-light-on-primary dark:text-dark-on-surface flex items-center justify-center hover:text-lime-accent dark:hover:text-dark-primary transition-colors">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">mail</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-sm uppercase tracking-wider text-lime-accent dark:text-dark-primary">Quick Links</h3>
            <a href="/#home" onClick={(e) => handleSectionLink(e, '#home')} className="font-body text-body-sm text-light-on-primary-container dark:text-dark-on-surface-variant hover:text-light-on-primary dark:hover:text-dark-on-surface">Home</a>
            <a href="/#about" onClick={(e) => handleSectionLink(e, '#about')} className="font-body text-body-sm text-light-on-primary-container dark:text-dark-on-surface-variant hover:text-light-on-primary dark:hover:text-dark-on-surface">About</a>
            <a href="/#products" onClick={(e) => handleSectionLink(e, '#products')} className="font-body text-body-sm text-light-on-primary-container dark:text-dark-on-surface-variant hover:text-light-on-primary dark:hover:text-dark-on-surface">Products</a>
            <a href="/#story" onClick={(e) => handleSectionLink(e, '#story')} className="font-body text-body-sm text-light-on-primary-container dark:text-dark-on-surface-variant hover:text-light-on-primary dark:hover:text-dark-on-surface">Our Story</a>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-sm uppercase tracking-wider text-lime-accent dark:text-dark-primary">Product Categories</h3>
            <a href="/#products" onClick={(e) => handleSectionLink(e, '#products')} className="font-body text-body-sm text-light-on-primary-container dark:text-dark-on-surface-variant hover:text-light-on-primary dark:hover:text-dark-on-surface">Leaf &amp; Greens Powders</a>
            <a href="/#products" onClick={(e) => handleSectionLink(e, '#products')} className="font-body text-body-sm text-light-on-primary-container dark:text-dark-on-surface-variant hover:text-light-on-primary dark:hover:text-dark-on-surface">Root &amp; Rhizome Powders</a>
            <a href="/#products" onClick={(e) => handleSectionLink(e, '#products')} className="font-body text-body-sm text-light-on-primary-container dark:text-dark-on-surface-variant hover:text-light-on-primary dark:hover:text-dark-on-surface">Fruit &amp; Berry Powders</a>
            <a href="/#products" onClick={(e) => handleSectionLink(e, '#products')} className="font-body text-body-sm text-light-on-primary-container dark:text-dark-on-surface-variant hover:text-light-on-primary dark:hover:text-dark-on-surface">Botanical Microalgae</a>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-sm uppercase tracking-wider text-lime-accent dark:text-dark-primary">Customer Support</h3>
            <button type="button" onClick={() => openInfo('orders')} className="text-left font-body text-body-sm text-light-on-primary-container dark:text-dark-on-surface-variant hover:text-light-on-primary dark:hover:text-dark-on-surface">Order Status (Demo)</button>
            <a href="/#contact" onClick={(e) => handleSectionLink(e, '#contact')} className="font-body text-body-sm text-light-on-primary-container dark:text-dark-on-surface-variant hover:text-light-on-primary dark:hover:text-dark-on-surface">Contact Us</a>
            <button type="button" onClick={() => openInfo('privacy')} className="text-left font-body text-body-sm text-light-on-primary-container dark:text-dark-on-surface-variant hover:text-light-on-primary dark:hover:text-dark-on-surface">Privacy Policy</button>
            <button type="button" onClick={() => openInfo('terms')} className="text-left font-body text-body-sm text-light-on-primary-container dark:text-dark-on-surface-variant hover:text-light-on-primary dark:hover:text-dark-on-surface">Terms &amp; Conditions</button>
          </div>
        </div>

        <div className="pt-gutter-md flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <p className="font-body text-body-sm text-light-on-primary-container dark:text-dark-on-surface-variant">
            &copy; 2026 Organic Powers. Interactive frontend prototype with placeholder product data.
          </p>
          <p className="font-label text-label-sm text-lime-accent dark:text-dark-primary">
            Pure Botanical Craft
          </p>
        </div>
      </div>
    </footer>
  );
}
