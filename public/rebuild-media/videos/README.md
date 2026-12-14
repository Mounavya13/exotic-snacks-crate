# Collection hover videos

Add one opening animation per featured product. The storefront looks for WebM first and then MP4:

`<product-slug>-hover.webm` or `<product-slug>-hover.mp4`

The original catalog image remains visible by default. On hover, the selected product tilts forward, its video replaces only that product, and the neighboring products remain in their original positions with reduced opacity. Moving the cursor outside the product area removes the video and restores the exact original layout.

## Required filenames

- `lays-kobe-beef-hover.webm`
- `fanta-grape-hover.webm`
- `pepsi-peach-hover.webm`
- `mountain-dew-trolli-cherry-lemon-hover.webm`
- `kitkat-cotton-candy-hover.webm`
- `kitkat-sweet-matcha-hover.webm`
- `kitkat-chunky-rolo-hover.webm`
- `oreo-double-mint-flavor-hover.webm`
- `oreo-blueberry-and-raspberry-flavor-hover.webm`
- `oreo-grape-peach-flavor-hover.webm`
- `extreme-sour-hover.webm`
- `cotton-candy-hover.webm`
- `exotic-hover.webm`
- `pocky-mint-hover.webm`
- `pocky-chocolate-hover.webm`
- `pocky-matcha-hover.webm`
- `pringles-chile-lime-flavor-hover.webm`
- `pringles-hot-blazin-chicken-flavor-hover.webm`
- `pringles-ketchup-hover.webm`

MP4 files can use the same names with the `.mp4` extension.

## Export guidance

- Keep the package aligned with its original catalog image so the swap does not jump.
- Begin with the closed package, then tilt/open it and animate only its contents outward.
- Use a transparent WebM when possible. For MP4, match the collection-card background exactly.
- Recommended duration: 1–2 seconds, muted, without an audio track.
- Keep the complete product inside the frame and use the same aspect ratio for all videos.
