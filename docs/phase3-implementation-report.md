# Phase 3 implementation report

## Logo and workspace scope

| Viewport | At the top of the homepage | After 156 px and on internal routes |
| --- | ---: | ---: |
| Desktop | 132 × 137 px | 60 × 62 px |
| Mobile and compact tablet header | 86 × 90 px | 48 × 50 px |

The original transparent 246 × 256 WebP contains visible pixels at every outside edge of its bounding box. The header displays that file with its natural aspect ratio and applies a top-left transform to the image inside a fixed compact layout slot. Navbar and utility positions stay fixed. The homepage applies a continuous, reversible scale from 0 to 156 px of native scroll. Internal routes use the compact dimensions at every scroll position. The background becomes solid navy as the homepage scrolls. Reduced-motion mode switches logo states without interpolating.

The workspace had no Git metadata, so Git could not report a diff. The active agent roster contained only this session, and the visible workspace processes included Vite servers. Phase 2 routing, catalog, pricing, availability, locations, search, cart, policies, checkout boundaries, and prerendering were excluded from the source-edit scope. Existing collection styling and header structure were carried forward.

## Scene implementation

The asset audit found the official logo, a separate wooden mascot cutout, a cosmic sky crop, and transparent product photography. It found no GLB, GLTF, OBJ, FBX, or video sequences in the public asset tree. The implementation uses Three.js with WebGL2, a perspective camera, and a transparent render surface over the existing cosmic background. [Three.js renderer reference](https://threejs.org/docs/#WebGLRenderer)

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

<!-- phase3-test-and-performance -->

## Files modified

- Header and hero composition. `src/components/Header.tsx`, `src/components/Hero.tsx`, `src/styles/base.css`, `src/styles/hero.css`
- Motion and rendering. `src/motion.ts`, `src/hero/assets.ts`, `src/hero/choreography.ts`, `src/hero/crate.ts`, `src/hero/scene.ts`
- Dependencies and regression tests. `package.json`, `package-lock.json`, `tests/hero.spec.ts`, `tests/landing.spec.ts`
- Documentation and evidence. `docs/asset-manifest.md`, this report, the Phase 3 screenshot and video directory, and the raw Lighthouse reports.

