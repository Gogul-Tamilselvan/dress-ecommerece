# Plan: Aarambh — Premium Indian Fashion Boutique

A cinematic, editorial eCommerce experience for Tamil Nadu-inspired ethnic wear (sarees, bridal, salwars, lehengas, kurtis). Frontend-only showcase with realistic product data and ₹ INR pricing — no backend/cart persistence in this pass.

## Design System

Defined in `src/styles.css` as semantic tokens (oklch):
- **Ivory** background, **deep maroon** primary, **temple gold** accent, **royal green** secondary, **rose gold** highlight
- Fonts: Cormorant Garamond (display), Playfair Display (headings), Inter (body) — loaded via Google Fonts in `__root.tsx`
- Custom utilities: gradient overlays, soft luxury shadows, glassmorphism navbar, fade/scale animations
- Rounded luxury buttons, editorial spacing scale

## Routes

```
src/routes/
  __root.tsx          → shared Navbar + Footer + fonts + meta
  index.tsx           → Home (all sections from brief)
  sarees.tsx          → Sarees listing + filters
  bridal.tsx          → Bridal collection editorial
  salwars.tsx         → Salwar listing
  party-wear.tsx      → Party wear listing
  wedding.tsx         → Wedding collection editorial
  new-arrivals.tsx    → New arrivals grid
  contact.tsx         → Contact / store locator
```

Each route gets its own `head()` with unique title, description, og:title/description.

## Home Page Sections (per brief)

1. **Hero** — cinematic full-bleed editorial banner, "2026 Collection — Timeless Indian Elegance", dual CTAs (Shop Collection / Explore Sarees), soft gradient overlay
2. **Trust Features** — 4 icon cards (Free Shipping, Easy Returns, Premium Fabrics, Secure Payments)
3. **Shop New Releases** — 8 category cards (Kanchipuram, Cotton, Bridal, Designer Salwars, Party Gowns, Kurtis, Half Sarees, Indo-Western)
4. **Product Grid** — 8 product cards with image, title, ₹ price, rating, wishlist, quick view, add-to-cart, color swatches, hover zoom
5. **Festive Sale Banner** — "Festive Collection — Flat 30% OFF" cinematic banner
6. **New Collections** — editorial large banners (Sequins, Designer Festive, Bridal, Reception, Temple Sarees)
7. **Real Looks** — masonry editorial gallery
8. **Occasion Wear** — 6 rounded cards (Wedding/Party/Festive/Reception/Traditional/Casual Ethnic)
9. **Watch & Shop** — Instagram-style social commerce grid
10. **Testimonials** — luxury customer review cards
11. **Newsletter** — cinematic background with email capture
12. **Footer** — collections, support, policies, socials, payment icons

## Shared Components

```
src/components/
  layout/Navbar.tsx       → glass floating sticky nav, search/wishlist/cart/profile icons
  layout/Footer.tsx       → editorial footer
  product/ProductCard.tsx → reusable card with hover effects
  product/CategoryCard.tsx
  sections/Hero.tsx
  sections/TrustFeatures.tsx
  sections/FestiveBanner.tsx
  sections/Testimonials.tsx
  sections/Newsletter.tsx
  sections/OccasionGrid.tsx
  sections/WatchAndShop.tsx
  sections/RealLooks.tsx
```

## Data

`src/data/products.ts` — typed product catalogue (~30 items) with name, category, price (₹), originalPrice, image, colors, rating, badges (New/Sale/Bestseller). Listing routes filter from this single source.

## Images

Generate ~10 hero/editorial images via `imagegen` (Tamil Nadu silk sarees, bridal portraits, festive campaign, model lifestyle). Product cards use a mix of generated assets + curated Unsplash editorial photography URLs to keep generation cost reasonable.

## Functionality (UI-only this pass)

Wishlist, cart, quick-view, filters, color/size selectors all render visually with local component state (toasts on add). No persistence or auth — those would be a follow-up pass with Lovable Cloud.

## Out of Scope (this pass)

- Real cart/checkout/payments
- Auth / user accounts
- Admin/CMS for products
- Backend search

Happy to layer these in next once the visual experience is approved.
