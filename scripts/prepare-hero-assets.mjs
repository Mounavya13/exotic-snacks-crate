import { readFile } from 'node:fs/promises'
import sharp from 'sharp'

async function original(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(20000) })
  if (!response.ok) throw new Error(`${response.status} ${url}`)
  return Buffer.from(await response.arrayBuffer())
}

// Trace existing pixels so package art and the illustrated mascot retain their proportions.
async function cutout(input, outline, bounds, width, file) {
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true })

  function inside(x, y) {
    let covered = false
    for (let index = 0, last = outline.length - 1; index < outline.length; last = index++) {
      const [a, b] = outline[index]
      const [c, d] = outline[last]
      if ((b > y) !== (d > y) && x < (c - a) * (y - b) / (d - b) + a) covered = !covered
    }
    return covered
  }

  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      if (!inside(x + .5, y + .5)) data[(y * info.width + x) * 4 + 3] = 0
    }
  }
  await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
    .extract(bounds).resize({ width, withoutEnlargement: true }).webp({ quality: 92 }).toFile(file)
}

const origin = 'https://exoticsnackscrate.com'
const [logo, banner, chips] = await Promise.all([
  original(origin + '/branding/logo-main.png'),
  original('https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/landing/fb3ed541-8bf7-4023-b18f-b10f3e8bbf32.png'),
  readFile('public/rebuild-media/products/lays-kobe-beef-640.webp'),
])
const meta = await sharp(banner).metadata()
await Promise.all([
  cutout(logo, [[147, 215], [177, 190], [222, 195], [230, 211], [236, 236], [257, 242], [260, 306], [127, 308], [127, 247], [141, 240]],
    { left: 124, top: 186, width: 140, height: 122 }, 140, 'public/rebuild-media/brand/mascot.webp'),
  cutout(chips, [[122, 29], [441, 22], [441, 53], [431, 78], [426, 137], [428, 316], [439, 395], [453, 444], [448, 463], [108, 476], [140, 416], [145, 357], [144, 213], [150, 141], [134, 93], [124, 61]],
    { left: 106, top: 19, width: 352, height: 459 }, 281, 'public/rebuild-media/images/hero-lays.webp'),
  sharp(banner).extract({ left: 0, top: 0, width: Math.round(meta.width * .45), height: Math.round(meta.height * .225) })
    .resize({ width: 620 }).webp({ quality: 76 }).toFile('public/rebuild-media/images/cosmic-sky.webp'),
])

