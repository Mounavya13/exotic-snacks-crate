import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'

const source = 'https://exoticsnackscrate.com'
const output = 'public/rebuild-media'
const page = (index) => getJson(`${source}/api/products/page?sort=created-descending&page=${index}&size=48`)
const fontFiles = [
  ['barlow-condensed-900.woff2', 'https://fonts.gstatic.com/s/barlowcondensed/v13/HTxwL3I-JCGChYJ8VI-L6OO_au7B45L0z3bWuQ.woff2'],
  ['space-grotesk.woff2', 'https://fonts.gstatic.com/s/spacegrotesk/v22/V8mDoQDjQSkFtoMM3T6r8E7mPbF4Cw.woff2'],
  ['OFL-barlow.txt', 'https://raw.githubusercontent.com/google/fonts/main/ofl/barlowcondensed/OFL.txt'],
  ['OFL-space-grotesk.txt', 'https://raw.githubusercontent.com/google/fonts/main/ofl/spacegrotesk/OFL.txt'],
]

async function retrieve(url) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(25000) })
      if (!response.ok) throw new Error(`${response.status} ${url}`)
      return Buffer.from(await response.arrayBuffer())
    } catch (error) {
      if (attempt === 2) throw error
      await new Promise((resolve) => setTimeout(resolve, (attempt + 1) * 300))
    }
  }
}

async function getJson(url) {
  return JSON.parse(await retrieve(url))
}

async function productCutout(input) {
  const { data, info } = await sharp(input)
    .rotate()
    .resize({ width: 760, height: 760, fit: 'inside', withoutEnlargement: true })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })
  const { width, height } = info
  const seen = new Uint8Array(width * height)
  const queue = new Int32Array(width * height)
  let start = 0
  let end = 0

  // Only remove pale background reachable from the outside. White type and logos
  // inside a package retain their original pixels.
  function enqueue(pixel) {
    if (seen[pixel]) return
    seen[pixel] = 1
    const offset = pixel * 4
    const r = data[offset]
    const g = data[offset + 1]
    const b = data[offset + 2]
    const pale = Math.min(r, g, b) >= 218 && Math.max(r, g, b) - Math.min(r, g, b) <= 19
    if (data[offset + 3] < 12 || pale) queue[end++] = pixel
  }
  for (let x = 0; x < width; x++) {
    enqueue(x)
    enqueue((height - 1) * width + x)
  }
  for (let y = 0; y < height; y++) {
    enqueue(y * width)
    enqueue(y * width + width - 1)
  }
  while (start < end) {
    const pixel = queue[start++]
    const x = pixel % width
    const y = Math.floor(pixel / width)
    if (x > 0) enqueue(pixel - 1)
    if (x < width - 1) enqueue(pixel + 1)
    if (y > 0) enqueue(pixel - width)
    if (y < height - 1) enqueue(pixel + width)
  }

  if (end >= width * height * 0.96) return input
  for (let i = 0; i < end; i++) data[queue[i] * 4 + 3] = 0
  let left = width
  let top = height
  let right = 0
  let bottom = 0
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (data[(y * width + x) * 4 + 3] < 80) continue
      left = Math.min(left, x)
      right = Math.max(right, x)
      top = Math.min(top, y)
      bottom = Math.max(bottom, y)
    }
  }

  if (left >= right || top >= bottom) return input
  return sharp(data, { raw: { width, height, channels: 4 } })
    .extract({ left, top, width: right - left + 1, height: bottom - top + 1 })
    .png()
    .toBuffer()
}

async function saveImage(input, target, width, quality = 82) {
  await sharp(input)
    .rotate()
    .resize({ width, height: width, fit: 'inside', withoutEnlargement: true })
    .webp({ quality })
    .toFile(join(output, target))
}

const [first, categories, settings, logo] = await Promise.all([
  page(0),
  getJson(`${source}/api/categories`),
  getJson(`${source}/api/public/landing-page-settings`),
  retrieve(`${source}/branding/logo-main.png`),
])
const pages = [first, ...await Promise.all(Array.from({ length: first.totalPages - 1 }, (_, i) => page(i + 1)))]
const products = pages.flatMap((result) => result.items)
if (products.length !== first.totalItems || new Set(products.map((item) => item.slug)).size !== products.length) {
  throw new Error('The original catalog changed during pagination. Retry the asset sync.')
}
await Promise.all(['brand', 'categories', 'fonts', 'images', 'products'].map((dir) => mkdir(join(output, dir), { recursive: true })))

const jobs = [
  ...fontFiles.map(([name, url]) => async () => writeFile(join(output, 'fonts', name), await retrieve(url))),
  async () => {
    const trimmed = await sharp(logo).trim({ threshold: 8 }).png().toBuffer()
    await saveImage(trimmed, 'brand/logo.webp', 300, 92)
    await sharp(logo).resize(144).png().toFile(join(output, 'brand/favicon.png'))
  },
  async () => {
    const image = await retrieve(settings.heroImageUrls[0])
    await Promise.all([540, 960].map((width) => saveImage(image, `images/original-campaign-${width}.webp`, width, 79)))
  },
  ...categories.filter((entry) => entry.imageUrl).map((entry) => async () => {
    const image = await retrieve(entry.imageUrl)
    await saveImage(image, `categories/${entry.slug}.webp`, 960)
  }),
  ...products.map((product) => async () => {
    if (!product.imageUrl) throw new Error(`Missing source image for ${product.slug}`)
    const cutout = await productCutout(await retrieve(product.imageUrl))
    await Promise.all([240, 360, 640].map((width) => saveImage(cutout, `products/${product.slug}-${width}.webp`, width, width === 240 ? 76 : 82)))
  }),
]
let next = 0
await Promise.all(Array.from({ length: 6 }, async () => {
  while (next < jobs.length) await jobs[next++]()
}))

const manifest = [
  '# Asset manifest',
  '',
  'The production namespace is `public/rebuild-media/`. Asset paths are additive alongside the live storefront.',
  '',
  '| Local file or family | Source | Usage |',
  '| --- | --- | --- |',
  `| brand/logo.webp and favicon.png | [Original brand mark](${source}/branding/logo-main.png) | Header, footer, crate artwork, favicon and Organization metadata |`,
  `| images/original-campaign-{540,960}.webp | [Original landing campaign](${settings.heroImageUrls[0]}) | Brand story and Open Graph |`,
  ...categories.filter((item) => item.imageUrl).map(
    (item) => `| categories/${item.slug}.webp | [Original ${item.name} art](${item.imageUrl}) | Collection page artwork |`,
  ),
  '| fonts/barlow-condensed-900.woff2 | [Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed) | Display type. SIL Open Font License included |',
  '| fonts/space-grotesk.woff2 | [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) | Body and controls. SIL Open Font License included |',
  '',
  'The interactive crate uses the original wooden mascot. Its package layers and all catalog imagery use actual storefront photos. Product photos use 240, 360 and 640 px maximum-edge WebP variants. Edge-connected pale studio backgrounds are removed where possible, and the remaining image is cropped to the product. Package branding and colors use the source photo.',
  '',
  'The separate mascot, sky crop and Lays matte are generated by `scripts/prepare-hero-assets.mjs` from the original logo, campaign and product artwork. [Hero audit](hero-audit.md)',
  '',
  '## Original product photos',
  '',
  '| Local files (240, 360 and 640 WebP) | Public source |',
  '| --- | --- |',
  ...products.map((item) => `| products/${item.slug}-*.webp | [${item.name.replaceAll('|', '\\|')}](${item.imageUrl}) |`),
  '',
  '## Missing source assets',
  '',
  '- Approved product-ready crate geometry, textures, label artwork and an open/close rig, or approved transparent footage/image frames of the branded crate.',
  '- Dedicated category art for Kit Kat, Pickle Kits and Pocky. Actual products represent these categories in the landing page.',
  '- Original store or team photography. The brand story uses the published campaign image.',
  '- Original source fonts were system fonts. The two display/body families above are locally hosted additions.',
  '',
]
await mkdir('docs', { recursive: true })
await writeFile('docs/asset-manifest.md', manifest.join('\n'))
console.log(`Prepared ${products.length} products and ${jobs.length} asset jobs.`)

