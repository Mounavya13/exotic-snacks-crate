import { Suspense, useEffect, useLayoutEffect, useRef } from 'react'
import type { ComponentType } from 'react'
import { useLocation, useNavigationType } from 'react-router'
import { Header } from './components/Header'
import { Footer } from './components/Editorial'
import { CartProvider, useCart } from './cart'
import { lazyPages, resolvePage } from './routes'
import type { PageId } from './routes'

const useBrowserLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect

function NavigationEffects({ title }: { title: string }) {
  const location = useLocation()
  const action = useNavigationType()
  const positions = useRef(new Map<string, number>())
  const previousKey = useRef<string>(undefined)

  useBrowserLayout(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    if (previousKey.current !== location.key) {
      const last = positions.current.get(location.key)
      const hash = location.hash.slice(1)
      const target = hash ? document.getElementById(hash) : undefined
      if (target) target.scrollIntoView({ behavior: 'instant' })
      else if (typeof last === 'number' && action === 'POP') window.scrollTo({ top: last, behavior: 'instant' })
      else if (previousKey.current !== undefined || action !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' })
      if (previousKey.current !== undefined && !target) document.querySelector('main')?.focus({ preventScroll: true })
      previousKey.current = location.key
    }
    const remember = () => positions.current.set(location.key, window.scrollY)
    window.addEventListener('scroll', remember, { passive: true })
    return () => window.removeEventListener('scroll', remember)
  }, [action, location])

  useEffect(() => { document.title = `${title} | Exotic Snacks Crate` }, [title])
  return null
}

function CartAnnouncement() {
  const { message } = useCart()
  return <p className="sr-only" role="status">{message}</p>
}

export default function App({ initialId, InitialPage }: { initialId: PageId; InitialPage: ComponentType }) {
  const location = useLocation()
  const { id, title } = resolvePage(location.pathname)
  const Page = id === initialId ? InitialPage : lazyPages[id]

  return <CartProvider>
    <div className="site" data-home={id === 'home'}>
      <Header />
      <CartAnnouncement />
      <main id="main" tabIndex={-1}>
        <Suspense fallback={<div className="route-loading shell" role="status">Loading page…</div>}>
          <Page />
          <NavigationEffects title={title} />
        </Suspense>
      </main>
      <Footer />
    </div>
  </CartProvider>
}

