import { lazy } from 'react'
import { matchPath } from 'react-router'
import { categories, products } from './data/catalog'
import { policies } from './data/site'

const loaders = {
  home: () => import('./pages/Home'),
  collection: () => import('./pages/Collection'),
  product: () => import('./pages/Product'),
  editorial: () => import('./pages/Information'),
  search: () => import('./pages/Search'),
  cart: () => import('./pages/Cart'),
  account: () => import('./pages/Account'),
  missing: () => import('./pages/NotFound'),
}

export type PageId = keyof typeof loaders

export function resolvePage(path: string): { id: PageId; title: string } {
  const pathname = path.replace(/\/+$/, '') || '/'
  if (pathname === '/') return { id: 'home', title: 'Rare Snacks & Drinks' }
  if (pathname === '/collections' || pathname === '/collections/all') return { id: 'collection', title: pathname.endsWith('/all') ? 'All products' : 'Collections' }

  const productAlias = matchPath('/collections/:collection/products/:slug', pathname)
  const productMatch = matchPath('/products/:slug', pathname) || productAlias
  if (productMatch) {
    const product = products.find(({ slug }) => slug === productMatch.params.slug)
    const collection = productAlias?.params.collection
    if (product && (!collection || collection === 'all' || collection === product.category)) return { id: 'product', title: product.name }
  }

  const collectionMatch = matchPath('/collections/:collection', pathname)
  if (collectionMatch) {
    const category = categories.find(({ id }) => id === collectionMatch.params.collection)
    if (category) return { id: 'collection', title: category.name }
  }

  const policy = policies.find(({ path }) => path === pathname)
  if (policy) return { id: 'editorial', title: policy.label }
  const locations: Record<string, [PageId, string]> = {
    '/about': ['editorial', 'About Us'], '/contact': ['editorial', 'Contact Information'],
    '/locations': ['editorial', 'Locations'], '/careers': ['editorial', 'Careers'],
    '/search': ['search', 'Search'], '/cart': ['cart', 'Shopping Cart'], '/checkout': ['cart', 'Checkout'],
    '/account': ['account', 'Account'], '/sign-in': ['account', 'Sign In'], '/sign-up': ['account', 'Create Account'],
    '/profile': ['account', 'Profile'], '/orders': ['account', 'Orders'], '/order-success': ['account', 'Order status'],
  }
  if (Object.hasOwn(locations, pathname)) {
    const [id, title] = locations[pathname]
    return { id, title }
  }
  return { id: 'missing', title: 'Page not found' }
}

export const lazyPages = {
  home: lazy(loaders.home), collection: lazy(loaders.collection), product: lazy(loaders.product),
  editorial: lazy(loaders.editorial), search: lazy(loaders.search), cart: lazy(loaders.cart),
  account: lazy(loaders.account), missing: lazy(loaders.missing),
}

export async function loadPage(id: PageId) { return (await loaders[id]()).default }

export const publicPaths = [
  '/', '/collections', '/collections/all', ...categories.map(({ id }) => '/collections/' + id),
  ...products.map(({ slug }) => '/products/' + slug),
  '/about', '/contact', '/locations', '/careers', ...policies.map(({ path }) => path),
]
export const appPaths = [...publicPaths, '/search', '/cart', '/checkout', '/account', '/sign-in', '/sign-up', '/profile', '/orders', '/order-success']

