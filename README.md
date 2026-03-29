# Appscrip Task — Product Listing Page (PLP)

A production-quality, SSR-rendered Product Listing Page built with **Next.js 14**, **pure CSS**, and the **FakeStore API**.

---

## 🗂 Folder Structure

```
appscrip-task-candidate/
├── components/
│   ├── Header.js        # Sticky header with logo, nav, search, cart, wishlist
│   ├── Filters.js       # Category, price, rating filters sidebar
│   ├── ProductCard.js   # Individual product card with hover effects
│   ├── ProductGrid.js   # Grid layout + skeleton loader + empty/error states
│   └── Footer.js        # Multi-column footer with links and social icons
├── pages/
│   ├── _app.js          # Global CSS injection
│   ├── _document.js     # Custom HTML document
│   └── index.js         # Main PLP page with getServerSideProps
├── styles/
│   └── globals.css      # Full design system with CSS variables
├── public/
│   └── favicon.ico
├── next.config.js       # Image domain config, compression
├── netlify.toml         # Netlify deployment config
├── package.json
└── .gitignore
```

---

## 🚀 Local Setup

### Prerequisites
- Node.js 18+
- npm 9+

### Steps

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/Appscrip-task-YOUR_NAME.git
cd Appscrip-task-YOUR_NAME

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev
# → Open http://localhost:3000

# 4. Build for production
npm run build

# 5. Start production server
npm start
```

---

## ☁️ Netlify Deployment

### Option A — Via Netlify CLI

```bash
npm install -g netlify-cli
netlify login
netlify init
netlify deploy --prod
```

### Option B — Via Netlify Dashboard

1. Push code to GitHub repo named `Appscrip-task-[your-name]`
2. Go to [app.netlify.com](https://app.netlify.com) → **New site from Git**
3. Connect GitHub repo
4. Set:
   - **Build command:** `npm run build`
   - **Publish directory:** `.next`
5. Click **Deploy site**

> **Important:** Install the Netlify Next.js plugin:
> ```bash
> npm install @netlify/plugin-nextjs
> ```

---

## ⚙️ SSR Implementation

### How it works

`getServerSideProps` in `pages/index.js` fetches product data **server-side on every request**:

```js
export async function getServerSideProps() {
  const res = await fetch('https://fakestoreapi.com/products');
  const products = await res.json();
  return { props: { products } };
}
```

**Why SSR?**
- Page HTML is fully rendered before it reaches the browser — crawlers see all product content immediately
- No layout shift or flash of empty content
- Product data is always fresh (not stale from build time)
- Enables proper Open Graph meta tags with real content

---

## 🔍 SEO Implementation

### Meta Tags
- `<title>` with brand and page context
- `<meta name="description">` with keyword-rich copy
- `<link rel="canonical">` for duplicate content prevention

### Open Graph & Twitter Cards
- `og:title`, `og:description`, `og:url`, `og:type`, `og:site_name`
- `twitter:card`, `twitter:title`, `twitter:description`

### Semantic HTML
- `<header role="banner">` — site header
- `<nav aria-label="...">` — multiple labeled navigation regions
- `<main id="main-content">` — primary content
- `<section aria-labelledby="...">` — hero with linked heading
- `<article aria-label="...">` — each product card
- `<aside aria-label="...">` — filters sidebar
- `<footer role="contentinfo">` — site footer

### Heading Hierarchy
- Single `<h1>` for the page title ("Discover All Products")
- `<h2>` for product titles and section headings
- `<h3>` for filter group titles and footer columns

### Images
- `alt` text on every product image describing product name
- `priority` prop on above-fold images for LCP optimization
- `next/image` with `fill` + `sizes` for responsive, optimized images

### Schema Markup (JSON-LD)
```json
{
  "@context": "https://schema.org",
  "@type": "ItemList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "item": {
        "@type": "Product",
        "offers": { "@type": "Offer" },
        "aggregateRating": { "@type": "AggregateRating" }
      }
    }
  ]
}
```

---

## ♿ Accessibility

- `aria-label` on all interactive elements
- `aria-current="page"` on active nav links
- `aria-pressed` on toggle buttons
- `aria-live="polite"` on product grid for dynamic updates
- `aria-busy` during loading states
- `role="dialog"` and `aria-modal` on mobile filter drawer
- Keyboard-navigable filter groups

---

## 🎨 Design System

All design tokens live in CSS variables in `globals.css`:

```css
:root {
  --color-primary: #000000;
  --color-accent: #BFA980;
  --font-display: 'Playfair Display', serif;
  --font-body: 'DM Sans', sans-serif;
  /* ... */
}
```

---

## 📱 Responsive Breakpoints

| Screen | Columns | Layout |
|--------|---------|--------|
| ≥1280px | 4 cols | Sidebar + Grid |
| 1024–1280px | 3 cols | Sidebar + Grid |
| 768–1024px | 2 cols | No sidebar (drawer) |
| 480–768px | 1 col | No sidebar (drawer) |
| ≤480px | 2 cols | Compact cards |

---

## ✨ Features

- **SSR** with `getServerSideProps`
- **Filtering** by category, price range, rating
- **Sorting** by featured, price (asc/desc), rating, name
- **Loading skeletons** while data loads
- **Empty state** when no products match filters
- **Error state** with graceful messaging
- **Wishlist toggle** per product card
- **Add to Cart** with animated confirmation
- **Hover effects** on cards (zoom image, reveal actions, CTA button)
- **Mobile filter drawer** with overlay
- **Sticky header** + **sticky toolbar**
- **JSON-LD structured data** for all products
- **Pagination UI** (visual)

---

## 🏗 Key Technical Decisions

1. **Pure CSS over Tailwind** — Demonstrates CSS Grid, Flexbox, custom properties, and media queries without utility-class abstraction
2. **CSS Variables** — Design tokens enable consistent theming and easy maintenance
3. **`next/image`** — Automatic WebP conversion, lazy loading, prevents CLS
4. **`useMemo` for filtering** — Avoids recomputing on every render
5. **Component isolation** — Each component manages only its own state
6. **Minimal `node_modules`** — Only `next`, `react`, `react-dom` as dependencies
