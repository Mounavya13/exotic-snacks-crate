# Exotic Snacks Crate

The React and TypeScript storefront runs as an independent frontend with internal collections, product pages, search, a persistent browser cart and informational pages. The local build includes read-only checkout review and account support screens.

## Develop and verify

Use Node.js 24 LTS or a Node version supported by the installed Vite release.

```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm test
```

`npm run preview` serves the production build from `dist/`. Tests use the production preview and write responsive screenshots and the hero sequence to `docs/screenshots/`.

## Static hosting and direct URLs

Deploy `dist/` as a static site. The build writes HTML for the homepage, every canonical product and collection, their supported legacy aliases, informational pages, and commerce interface routes. Serve directory indexes for extensionless routes. It also writes `404.html`, an indexable sitemap, asset-cache headers, and a Netlify-compatible catch-all for missing paths.

An equivalent nginx configuration follows. Use it in the new site's server block after review and authorization.

```nginx
index index.html;
location / {
  try_files $uri $uri/index.html $uri/ =404;
}
error_page 404 /404.html;
location = /404.html { internal; }
location /rebuild-assets/ {
  expires 1y;
  add_header Cache-Control "public, immutable";
}
location /rebuild-media/ { expires 1d; }
```

For platforms with a single-page application rewrite only, route fallback requests to `index.html`. React renders the matching page or the missing-page view. Serve the generated 404 document with status 404 on hosts that allow custom status handling.

The production canonical and sitemap target the planned client hostname. Product selection, search, cart, account and policy navigations use the current site origin. See [commerce integration requirements](docs/commerce-integration.md) for the merchant-side work required to enable real orders and authentication.

## Source data and creative assets

- `src/data/catalog.json` holds the 116-product audited snapshot, including source availability and USD prices. Update the snapshot and locally cached image variants together after reviewing source catalog changes.
- `src/data/information.json` holds original editorial and policy copy. `src/data/locations.ts` holds the verified public directory record. The original 14 are retained in the [location audit](docs/location-verification.md).
- `public/rebuild-media/` contains the original branding and products, optimized photo sizes, and the local fonts.
- `node scripts/prepare-assets.mjs` regenerates the original media variants. `node scripts/prepare-hero-assets.mjs` regenerates the original-logo mascot, campaign sky crop and hero chip cutout.
- The [implementation report](docs/implementation-report.md) links the source audit, animation evidence, QA results and ordinary Chrome Lighthouse reports.

