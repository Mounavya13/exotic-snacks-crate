import snapshot from './catalog.json'
import { collectionNav } from './categories'
import { media } from './site'

export type CollectionId = typeof collectionNav[number]['id']
export interface Category {
  id: CollectionId
  name: string
  hasBanner: boolean
}
export interface Product {
  slug: string
  name: string
  category: CollectionId
  price: number
  sale: number | null
  stock: number
  description?: string
}

export const categories = snapshot.categories as Category[]
export const products = snapshot.products as Product[]
export const productsBySlug = new Map(products.map((product) => [product.slug, product]))
export const productImage = (slug: string, width: 240 | 360 | 640) => `${media}/products/${slug}-${width}.webp`
const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
export const priceLabel = (price: number) => usd.format(price)
export const priceOf = (product: Product) => product.sale !== null && product.sale < product.price ? product.sale : product.price
export const categoryFor = (id: CollectionId) => categories.find((category) => category.id === id)!

export const categoryArtwork: Record<CollectionId, { color: string; products: string[]; sourceArt?: [number, number] }> = {
  chips: { color: 'peach', products: ['lays-kobe-beef'], sourceArt: [318, 159] },
  drinks: { color: 'lilac', products: ['fanta-grape', 'pepsi-peach', 'mountain-dew-trolli-cherry-lemon'], sourceArt: [960, 540] },
  'kit-kat': { color: 'rose', products: ['kitkat-cotton-candy', 'kitkat-sweet-matcha', 'kitkat-chunky-rolo'] },
  oreo: { color: 'blue', products: ['oreo-double-mint-flavor', 'oreo-blueberry-and-raspberry-flavor', 'oreo-grape-peach-flavor'], sourceArt: [960, 720] },
  'pickle-kits': { color: 'cyan', products: ['extreme-sour', 'cotton-candy', 'exotic'] },
  pocky: { color: 'rose', products: ['pocky-mint', 'pocky-chocolate', 'pocky-matcha'] },
  pringles: { color: 'peach', products: ['pringles-chile-lime-flavor', 'pringles-hot-blazin-chicken-flavor', 'pringles-ketchup'], sourceArt: [960, 640] },
}

const normalize = (value: string) => value.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ')
const brandAliases = [
  { known: /\bkit ?kat\b/i, alias: 'kit kat kitkat' },
  { known: /\bmount(?:ain|ian) dew\b/i, alias: 'mountain dew mtn dew' },
  { known: /\bcoke\b/i, alias: 'coca cola' },
  { known: /\b7up\b/i, alias: '7 up' },
  { known: /\bair heads\b/i, alias: 'airheads' },
]
const searchIndex = products.map((product) => {
  const knownBrands = brandAliases.filter(({ known }) => known.test(product.name)).map(({ alias }) => alias)
  return {
    product,
    text: normalize([product.name, product.slug, categoryFor(product.category).name, product.description, ...knownBrands].join(' ')),
  }
})

export function searchProducts(query: string) {
  const words = normalize(query).split(/\s+/).filter(Boolean)
  return searchIndex.filter(({ text }) => words.every((word) => text.includes(word))).map(({ product }) => product)
}
