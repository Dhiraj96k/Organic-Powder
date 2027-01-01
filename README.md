# 🌿 Organic Powers — Superfoods Storefront

> **Pure Botanical & Superfood Powders** — a serene, responsive D2C storefront blending deep forest greens, warm botanical cream surfaces, subtle glassmorphism, and fluid pendulum motion across **Light** and **Dark** themes.

---

## ✨ Highlights

- **Interactive Pendulum Arc Hero** — drag, swipe, scroll-wheel, or arrow-key through all 6 superfood pouches along a responsive botanical arc powered by `ResizeObserver` sizing and a dynamic glassmorphic detail panel.
- **Full Light & Dark Themes** — persisted in `localStorage` (`op-theme`) with flash-free initialization in `index.html` and system preference fallback.
- **Desktop & Mobile App Product Views** — dedicated editorial desktop Product Detail & Ingredients page (`/product/:id`) plus a compact 390px-centered Mobile App layout (`/mobile/product/:id`) with a swipeable switcher strip and sticky safe-area bottom action bar.
- **Live Search, Quick View & Cart Drawer** — instant keyword filtering across product names, ingredients, and descriptions; quick-view modal; and slide-over shopping bag with pack-size variants (`Single Pouch`, `2-Pack Bundle`, `400g Refill`) and quantity controls.
- **Viewport-Fitted Responsive Layout** — fluid `clamp()` typography, `svh` section framing, `scroll-padding-top` / `scroll-margin-top` offset for the sticky glass header, `overflow-x: clip` guards, and `prefers-reduced-motion` support.
- **Honest Frontend Prototype** — sample reviews, orders (`#OP-1042`), login, checkout, and contact enquiry confirmations are clearly labeled placeholder flows ready for backend integration.

---

## 🧭 Routes & Pages

| Route | Page | Description |
| :--- | :--- | :--- |
| `/` | **Landing Page** | Pendulum Hero (`#home`), Philosophy (`#about`), Why Choose Us (2+3 grid), Explore Our Products (`#products`), Our Story parallax (`#story`), Testimonials, Contact form (`#contact`) |
| `/product/:id` | **Product Detail (Desktop)** | Breadcrumb & 6-pill switcher, batch badge, thumbnail gallery, pack size selector, qty stepper, quality highlights, Botanical Profile, Sample Nutritional Profile (per 5g), 3-step sourcing journey, Culinary Rituals, Related Powders |
| `/mobile/product/:id` | **Product Detail (Mobile App)** | Compact app top bar, horizontal swipeable switcher, stacked pack selector, 2×2 highlights, compact footer, sticky bottom **Add to Bag** bar |

Supported product slugs (`:id`): `moringa`, `beetroot`, `ashwagandha`, `amla`, `turmeric`, `spirulina`.

---

## 🛍️ Product Catalog (Sample Data)

| Product | Origin | Default Weight | Batch | Price |
| :--- | :--- | :---: | :---: | :---: |
| Organic Moringa Powder | Southern India · Shade-Dried | 200g | `BATCH #OP-26A` | `$24.00` |
| Beetroot Powder | Pacific Northwest · Low-Temp Dried | 200g | `BATCH #OP-26B` | `$22.00` |
| Ashwagandha Powder | Rajasthan · Sun-Cured Root | 150g | `BATCH #OP-26C` | `$28.00` |
| Amla Powder | Central India · Wild-Harvested | 200g | `BATCH #OP-26D` | `$21.00` |
| Turmeric Powder | Kerala · Heirloom Rhizome | 200g | `BATCH #OP-26E` | `$23.00` |
| Spirulina Powder | Controlled Freshwater · Cold-Pressed | 150g | `BATCH #OP-26F` | `$29.00` |

> Pack sizes are currently computed in `src/data/products.js` via `getPackOptions(product)`: Single Pouch (`basePrice`), 2-Pack Bundle (`basePrice × 2 − $4`), and 400g Refill (`round(basePrice × 1.75)`).

---

## 🎨 Design System

Tokens are sourced from the Stitch project (**Organic Powers Superfoods Storefront**, ID `3899524119264212747`) and configured in [`tailwind.config.js`](./tailwind.config.js) and [`src/index.css`](./src/index.css).

### Color Palette

| Role | Light Theme | Dark Theme |
| :--- | :---: | :---: |
| **Background / Surface** | `#F7F8F0` | `#101C16` |
| **Elevated Surface** | `#EDF1E7` | `#16251B` |
| **Primary Action** | `#245B3B` | `#A8CB91` |
| **Lime Accent** | `#B8CF8A` | `#D5E6B5` |
| **Primary Ink** | `#203A29` | `#F0F5EA` |
| **Muted Moss / Secondary** | `#667568` | `#A8B9A9` |
| **Glass Surface** | `rgba(255,255,255,0.68)` | `rgba(255,255,255,0.06)` |

### Typography

- **Display & Headlines:** `Playfair Display` (editorial botanical serif, fluid `clamp()` scale)
- **Body, Titles & Labels:** `Raleway` (clean geometric sans)
- **Weights, Prices & Batch Codes:** `Source Code Pro` (tabular numeric alignment)
- **Icons:** `Material Symbols Outlined`

---

## 🛠️ Tech Stack

- **UI:** React 18 (`^18.3.1`)
- **Build Tool:** Vite 5 (`^5.4.11`)
- **Routing:** React Router 6 (`^6.28.0`)
- **Styling:** Tailwind CSS 3 (`^3.4.17`) + `@tailwindcss/forms`
- **State Management:** React Context API (`StoreContext`) + `localStorage` for theme preference

---

## 📁 Project Structure

```text
organic-powers/
├── public/
│   └── images/                      # 6 pouch photos + brand_botanicals.jpg + story_harvest.jpg
├── src/
│   ├── components/
│   │   ├── CartDrawer.jsx           # Slide-over shopping bag & demo order summary
│   │   ├── Footer.jsx               # Full desktop & compact mobile footer
│   │   ├── Header.jsx               # Sticky glass header, theme/search/cart controls & mobile nav
│   │   ├── InfoModal.jsx            # Demo Orders, Login, Privacy & Terms modals
│   │   ├── PendulumHero.jsx         # Interactive drag/wheel/keyboard arc carousel
│   │   ├── ProductCard.jsx          # Equal-height responsive product card
│   │   ├── ProductModal.jsx         # Quick-view dialog linking to full detail page
│   │   └── SearchModal.jsx          # Live keyword search overlay
│   ├── context/
│   │   └── StoreContext.jsx         # Theme, cart, search, quick-view & modal state
│   ├── data/
│   │   └── products.js              # PRODUCTS, getPackOptions, TESTIMONIALS, INFO_COPY
│   ├── pages/
│   │   ├── LandingPage.jsx          # Main storefront landing page (/)
│   │   ├── ProductDetailPage.jsx    # Desktop product & ingredients page (/product/:id)
│   │   └── ProductDetailMobilePage.jsx # Mobile app product view (/mobile/product/:id)
│   ├── App.jsx                      # Routes & global overlays
│   ├── index.css                    # Glass tokens, viewport-fit rules, scroll offsets & motion
│   └── main.jsx                     # React entry point
├── index.html                       # Fonts, Material Symbols, viewport-fit & theme init
├── postcss.config.js
├── tailwind.config.js               # Fluid type scale, brand colors, radii & motion tokens
├── vite.config.js
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ (tested with Node 26)
- **npm**

### Install & Run

```bash
# 1. Install dependencies
npm install

# 2. Start local development server (http://localhost:5173)
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build locally
npm run preview
```

> **Windows PowerShell tip:** If script execution policy blocks bare `npm` / `npx` shims, run `npm.cmd install`, `npm.cmd run dev`, and `npm.cmd run build`.

---

## ♿ Motion, Accessibility & Responsive Notes

- Semantic landmarks, `aria-label`, `aria-expanded`, `aria-pressed`, `role="tablist"`, `role="dialog"`, and `Escape`-to-close support across all overlays.
- `prefers-reduced-motion: reduce` disables continuous pouch floating/sway animations and smooth scrolling.
- `viewport-fit=cover` with safe-area bottom insets on the cart drawer and sticky mobile action bar.
- Dynamic `scroll-padding-top` and `scroll-margin-top` keep anchor navigation clear of the sticky header.
- `overflow-x: clip` prevents accidental horizontal scrolling without breaking `position: sticky`.

---

## 📋 Backend & Database Requirements

This repository is currently a **frontend-only prototype**. A complete backend & database specification (covering all **21** page/section entries, **33** REST endpoints with sample JSON, **17** normalized tables, Admin Panel CRUD, User/Cart/Order/Payment workflows, hardcoded data mapping, and **13** pending clarification decisions) has been prepared in:

- `../Organic_Powers_Backend_API_Database_Requirements.xlsx`

### Planned Integration Roadmap

- [ ] Finalize backend stack, database, auth method, payment gateway, and currency
- [ ] Replace `PRODUCTS`, `getPackOptions`, and `TESTIMONIALS` with live API endpoints
- [ ] Persist guest & authenticated shopping carts server-side
- [ ] Connect Login / Register / Orders modals to real auth and order tracking APIs
- [ ] Integrate checkout, payment gateway webhooks, and server-side totals/inventory
- [ ] Connect `#contact` form to persistent enquiries + transactional email notifications
- [ ] Add Admin Panel for catalog, orders, reviews, enquiries, media uploads, and legal pages

---

## 📄 License / Notice

Interactive frontend prototype for **Organic Powers** with placeholder product details, sample reviews, and demo order/enquiry confirmations. Replace placeholder contact details (`hello@organicpowers.store`, `418 Botanical Way, Portland, OR`), legal text, and sample nutrition data before production launch.
