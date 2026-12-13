# Phase 3 implementation report

## Logo and workspace scope

| Viewport | At the top of the homepage | After 156 px and on internal routes |
| --- | ---: | ---: |
| Desktop | 132 × 137 px | 60 × 62 px |
| Mobile and compact tablet header | 86 × 90 px | 48 × 50 px |

The original transparent 246 × 256 WebP contains visible pixels at every outside edge of its bounding box. The header displays that file with its natural aspect ratio and applies a top-left transform to the image inside a fixed compact layout slot. Navbar and utility positions stay fixed. The homepage applies a continuous, reversible scale from 0 to 156 px of native scroll. Internal routes use the compact dimensions at every scroll position. The background becomes solid navy as the homepage scrolls. Reduced-motion mode switches logo states without interpolating.

The workspace had no Git metadata, so Git could not report a diff. The active agent roster contained only this session, and the visible workspace processes included Vite servers. Phase 2 routing, catalog, pricing, availability, locations, search, cart, policies, checkout boundaries, and prerendering were excluded from the source-edit scope. Existing collection styling and header structure were carried forward.

## Scene implementation

The asset audit found the official logo, a separate wooden mascot cutout, a cosmic sky crop, and transparent product photography. It found no GLB, GLTF, OBJ, FBX, or video sequences in the public asset tree. The implementation uses Three.js with WebGL2, a perspective camera, and a transparent render surface over the existing cosmic background. [Three.js renderer reference](https://threejs.org/docs/pages/WebGLRenderer.html)

- **Crate geometry** uses rounded-box boards with separate floor, four slatted walls, actual handle openings, corner supports, lower rails, and instanced nail heads. A deterministic grain texture supplies knots and long fibers. Directional, hemisphere, and internal point lighting shade the crate. A soft projected contact texture anchors it to the floor.
- **Camera and crate** use position and aim keyframes, an alternating camera angle, a field-of-view change, and independent crate rotation and height. The open top retains the silhouette of the illustrated brand crate. There is no artificial lid.
- **Products** use the verified Lay’s, Fanta, Kit Kat, Pocky, Oreo, and Pringles cutouts. They are alpha-cut texture planes in the 3D scene, with actual world-space positions and depth testing against one another and the crate. Their individual roll, pitch, yaw, scale, and staggered rise carry them out of the open crate. Mobile keeps four planes and uses a separate camera framing.
- **Scroll control** uses one GSAP timeline with `start: 'top top'`, pin spacing, direct scrubbing, and resize invalidation. The desktop pin travels 214% of viewport height, the tablet pin 125%, and the mobile pin 82%. Camera, crate, product positions, and DOM transitions are functions of the same timeline progress. The hero releases into the existing marquee.
- **Fallback and cleanup** preserve the complete illustrated composition while the renderer loads, when reduced motion is enabled, and if WebGL is unavailable or lost. Reduced-motion and WebGL-failure fallbacks remove the pin. The renderer only draws on progress, visibility, or size changes and stops drawing out of view. Route changes cancel uploads and dispose the context, observers, geometry, materials, textures, image bitmaps, and scheduled frames.

## Visual evidence

[0%](screenshots/phase3/progress-000.jpg) · [10%](screenshots/phase3/progress-010.jpg) · [25%](screenshots/phase3/progress-025.jpg) · [40%](screenshots/phase3/progress-040.jpg) · [55%](screenshots/phase3/progress-055.jpg) · [70%](screenshots/phase3/progress-070.jpg) · [85%](screenshots/phase3/progress-085.jpg) · [100%](screenshots/phase3/progress-100.jpg)

[Scroll video with forward and reverse playback](screenshots/phase3/cinematic-scroll.webm) · [Tablet 3D frame](screenshots/phase3/tablet-cinematic.jpg) · [Mobile 3D frame](screenshots/phase3/mobile-cinematic.jpg)

[Desktop full page](screenshots/phase3/desktop.jpg) · [Tablet full page](screenshots/phase3/tablet.jpg) · [Mobile full page](screenshots/phase3/mobile.jpg) · [Internal collection, desktop](screenshots/phase3/collection-desktop.jpg) · [Internal collection, mobile](screenshots/phase3/collection-mobile.jpg)

The three full-page screenshots use reduced motion for consistent capture. The individual frames and recorded scroll sequence show the actual WebGL canvas.

## Verification and performance

Lint, TypeScript, and the production build passed. All 33 Playwright tests passed, including the 29 Phase 2 cases. The new coverage measures logo dimensions and nav stability, verifies tablet resizing, checks static behavior without WebGL, and simulates graphics-context loss. The visual tests also verify pixel changes during orbit, package separation, and backward scroll, with no browser errors in the desktop and mobile cinema checks.

Checksums matched for 22 protected Phase 2 files. The build still pre-rendered 143 routes, 232 product aliases, and a 404 fallback.

The active Three.js 0.187.0 renderer and model are in a separate 545.98 kB minified chunk, 136.95 kB gzip. Vite flags the chunk above its default 500 kB threshold. It is loaded only for a visible, motion-enabled homepage hero. The initial application chunk is 295.90 kB minified and 93.44 kB gzip. The separate GSAP motion chunk is 116.13 kB minified and 45.63 kB gzip.

Lighthouse 13.8 ran twice per profile in default headless Chrome 158 on Windows with GPU settings unchanged. The standard navigation reports did not capture the deferred renderer request, so the table measures the initial storefront and static hero path.

| Profile | Performance | Accessibility | Best practices | SEO | LCP | CLS | Total blocking time |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [Mobile 1](phase3-lighthouse-mobile-1.json) | 96 | 100 | 100 | 100 | 1.59 s | 0.00000 | 200 ms |
| [Mobile 2](phase3-lighthouse-mobile-2.json) | 99 | 100 | 100 | 100 | 1.59 s | 0.00000 | 95 ms |
| [Desktop 1](phase3-lighthouse-desktop-1.json) | 100 | 100 | 100 | 100 | 0.22 s | 0.00034 | 7 ms |
| [Desktop 2](phase3-lighthouse-desktop-2.json) | 100 | 100 | 100 | 100 | 0.22 s | 0.00034 | 0 ms |

A separate unthrottled Chrome 158 probe enabled motion, confirmed the WebGL renderer request and actual canvas, and scrubbed the scene for about 2.4 seconds on each viewport. Both viewport profiles used the same test machine GPU. The mobile result is a viewport and DPR emulation. Browser frame intervals describe scheduled callbacks on this machine. [Raw active-WebGL measurements](phase3-webgl-probe.json)

| Viewport | First WebGL frame after navigation | Render buffer | 95th percentile frame interval during scrub | Main-thread tasks over 50 ms during scrub |
| --- | ---: | ---: | ---: | ---: |
| Desktop | 1343 ms | 789 × 724 | 13.5 ms | 0 |
| Mobile | 549 ms | 468 × 426 | 13.5 ms | 0 |

The product planes preserve the original labels and aspect ratios. They have no modeled packaging thickness or back artwork. The 3D prop is an original procedural reconstruction using the look of the illustrated wood mascot. Field performance was outside this local test.

## Files modified

- Header and hero composition. `src/components/Header.tsx`, `src/components/Hero.tsx`, `src/styles/base.css`, `src/styles/hero.css`
- Motion and rendering. `src/motion.ts`, `src/hero/assets.ts`, `src/hero/choreography.ts`, `src/hero/crate.ts`, `src/hero/scene.ts`
- Dependencies and regression tests. `package.json`, `package-lock.json`, `tests/hero.spec.ts`, `tests/landing.spec.ts`
- Documentation and evidence. `docs/asset-manifest.md`, this report, the Phase 3 screenshot and video directory, and the raw Lighthouse reports.

