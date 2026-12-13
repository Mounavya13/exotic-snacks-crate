import { productImage } from '../data/catalog'
import { media } from '../data/site'

export const heroProducts = [
  { id: 'chips', slug: 'lays-kobe-beef', height: 2.08, delay: 0, mobile: true },
  { id: 'soda', slug: 'fanta-grape', height: 2.54, delay: .015, mobile: true },
  { id: 'chocolate', slug: 'kitkat-sweet-matcha', height: 1.38, delay: .030, mobile: true },
  { id: 'pocky', slug: 'pocky-chocolate', height: 2.27, delay: .038, mobile: true },
  { id: 'oreo', slug: 'oreo-double-mint-flavor', height: .72, delay: .049, mobile: false },
  { id: 'crisps', slug: 'pringles-hot-blazin-chicken-flavor', height: 1.98, delay: .061, mobile: false },
] as const

export type HeroProduct = typeof heroProducts[number]
export type SceneSize = 'desktop' | 'tablet' | 'mobile'

export function heroProductImage(product: HeroProduct, compact = false) {
  return product.id === 'chips' ? `${media}/images/hero-lays.webp` : productImage(product.slug, compact ? 240 : 360)
}

