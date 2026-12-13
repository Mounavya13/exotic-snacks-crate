# Phase 2 implementation report

## Location and source verification

All 14 prior mall addresses came from the original storefront’s unlinked /locations page and public frontend bundle. Three matched public listings under Exotic Snack Guys. The other eleven lacked independent corroboration. All 14 are recorded in the [location verification report](location-verification.md) and excluded from the public pages. The independent [Riverchase Galleria tenant directory](https://www.riverchasegalleria.com/en/directory/33581/) lists Exotic Snacks Crate in Hoover, Alabama. The new /locations page includes that listing, its address, and directions. The homepage includes only the required footer link to Locations.

Current public catalog responses confirmed the same 116 unique product handles and no identity or price changes. The application now includes the source stock snapshot. All 116 checked product routes render internally with the correct name, price, original imagery and any published description. No selectable variants were observed in the source product schema or detail interface. [Complete source inventory](source-content-audit.md) · [Asset manifest](asset-manifest.md)

## Hero

The former GSAP transforms ran while the unpinned hero left the viewport. The rebuilt scene pins before packages separate, keeping the original crate mascot and product photos visible through the title change. It scrubs directly against native scroll, reverses in place, and releases into the marquee. Mobile uses a shorter, independently responsive sequence. Reduced motion uses the complete static opening frame. The original logo stays intact and the colors were sampled from the original logo and campaign. [Root cause and stage-by-stage evidence](hero-audit.md)

## Internal route inventory

| New internal destinations | Routes |
| --- | --- |
| Home, collection index and full catalog | /, /collections, /collections/all |
| Collection pages | /collections/chips, /collections/drinks, /collections/kit-kat, /collections/oreo, /collections/pickle-kits, /collections/pocky, /collections/pringles |
| Product details | /products/:slug for all 116 verified records |
| Original collection-scoped product paths | /collections/:category/products/:slug and /collections/all/products/:slug for each corresponding product |
| Search, cart, checkout review | /search, /cart, /checkout |
| Account support and order status | /account, /sign-in, /sign-up, /profile, /orders, /order-success |
| Company and contact | /about, /contact, /locations, /careers |
| Original policies | /privacy-policy, /shipping-policy, /refund-policy, /terms-of-service |
| Missing routes | Branded 404 view and static /404.html response document |

The 143 routes and 232 product aliases are pre-rendered by the production build. The host configuration in the README serves direct URLs and a genuine HTTP 404 response. The Vite preview displays the same missing-page view through its SPA fallback.

## Replaced outbound navigation and merchant status

The homepage collection CTAs, category menu, product cards, search results, account and cart icons, and policy links now use same-site routes. Checkout review and order-status interfaces also remain inside the new frontend. No navigation or form submits to the old storefront. Remaining user-invoked external destinations are Google Maps, the Riverchase Galleria property directory and the verified public business email.

The replacement cart persists locally and estimates subtotals using the catalog snapshot. The merchant’s custom same-origin API rejects the local preview origin. Authentication, authoritative price and inventory validation, Stripe Checkout, and confirmed orders require the authorized merchant integration. The new checkout review accepts no payment or personal details. [Merchant integration requirements](commerce-integration.md)

## Browser and production verification

- `npm run lint`, `npm run typecheck`, and `npm run build` passed.
- All 29 Playwright tests passed. The expanded suite checks all seven collections and all 116 product detail routes, direct loading, refresh, historical navigation, local search and cart changes, account and checkout status, locations, policies, responsive menus, missing routes, and unintended old-site links.
- Responsive checks cover 2560, 1920, 1440, 1280, 1024, 768, 430, 390, and 360 px. The nine checks include initial images, overflow, network and browser errors. The desktop and mobile motion tests compare product positions and pin bounds. Desktop also checks playback in both directions, unpinning, route cleanup, back-navigation scroll restoration, and refresh.
- Axe A/AA scans cover the mobile landing page plus the navigation and search dialogs.

## Screenshots

- [Full desktop page](screenshots/desktop.jpg) · [Full tablet page](screenshots/tablet.jpg) · [Full mobile page](screenshots/mobile.jpg)
- Hero [0%](screenshots/hero/progress-000.jpg) · [25%](screenshots/hero/progress-025.jpg) · [50%](screenshots/hero/progress-050.jpg) · [75%](screenshots/hero/progress-075.jpg) · [100%](screenshots/hero/progress-100.jpg) · [Forward and reverse video](screenshots/hero/scroll-forward-reverse.webm)

## Performance

Phase 1’s default Chrome scores were [68 mobile](lighthouse-mobile.json) and [77 desktop](lighthouse-desktop.json). Its diagnostic trace showed a long GPU task coinciding with renderer and compositor stalls. Phase 2 removes backdrop blur, repeated product drop shadows and smooth-scroll input competing with native scroll. Hero art uses smaller separately composited layers, the marquee pauses outside the viewport, and routes load their own modules. The homepage keeps eight product cards and loads catalog imagery on collection or search routes as needed. Static build assets have cache headers.

Lighthouse 13.8 ran twice per profile on the local production preview in ordinary headless Chrome 158 on Windows. GPU acceleration used Chrome’s default configuration.

| Profile | Performance | Accessibility | Best practices | SEO | LCP | CLS | Total blocking time |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [Mobile 1](phase2-lighthouse-mobile-1.json) | 100 | 100 | 100 | 100 | 0.77 s | 0.00001 | 74 ms |
| [Mobile 2](phase2-lighthouse-mobile-2.json) | 99 | 100 | 100 | 100 | 0.76 s | 0.00001 | 95 ms |
| [Desktop 1](phase2-lighthouse-desktop-1.json) | 100 | 100 | 100 | 100 | 0.22 s | 0.00034 | 0 ms |
| [Desktop 2](phase2-lighthouse-desktop-2.json) | 100 | 100 | 100 | 100 | 0.22 s | 0.00034 | 0 ms |

The two mobile runs measured 74–95 ms of total blocking time. Both desktop runs measured 0 ms. The default-Chrome runs showed no long unattributable stalls comparable to the Phase 1 diagnostic trace.

The scores are local lab measurements. Field INP is unavailable for this preview.

## Files modified

- Routing, app and cart. `src/App.tsx`, `src/main.tsx`, `src/routes.ts`, `src/cart.tsx`, `src/pages/*`
- Components, motion and design. `src/components/*`, `src/motion.ts`, `src/styles/*`, `index.html`
- Source and assets. `src/data/*`, `public/rebuild-media/brand/mascot.webp`, `public/rebuild-media/images/cosmic-sky.webp`, `public/rebuild-media/images/hero-lays.webp`
- Build, hosting and verification. `package.json`, `package-lock.json`, `public/_redirects`, `scripts/prepare-assets.mjs`, `scripts/prepare-hero-assets.mjs`, `scripts/prerender.mjs`, `tests/*`, `README.md`, and `docs/*`

The outstanding work is merchant-authorized account and payment integration and approval of any additional store listings. The source inquiry forms have no verified submission service. No authentic 3D rig or separate production layers were supplied for the original mascot.

