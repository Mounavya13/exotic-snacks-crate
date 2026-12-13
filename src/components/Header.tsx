import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, Search, ShoppingBag, UserRound, X } from 'lucide-react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router'
import { collectionNav } from '../data/categories'
import { media } from '../data/site'
import { useCart } from '../cart'
import { SearchSuggestions } from './SearchSuggestions'

export function Header() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const navigate = useNavigate()
  const { count } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const menu = useRef<HTMLDialogElement>(null)
  const search = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const brandmark = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const mark = brandmark.current
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    const update = () => {
      frame = 0
      const distance = Math.max(0, window.scrollY)
      const compact = reducedMotion.matches ? Number(distance > 28) : Math.min(1, distance / 156)
      mark?.style.setProperty('--logo-oversize', isHome ? String((1 - compact) ** 1.25) : '0')
      setScrolled(isHome && distance > 28)
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    // Scroll restoration can run after this header renders on a route change.
    schedule()
    if (isHome) window.addEventListener('scroll', schedule, { passive: true })
    reducedMotion.addEventListener('change', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      reducedMotion.removeEventListener('change', schedule)
    }
  }, [isHome])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 941px)')
    const closeOnDesktop = () => { if (desktop.matches) menu.current?.close() }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  const closeMenu = () => menu.current?.close()
  const closeSearch = () => search.current?.close()

  function openSearch() {
    setQuery('')
    search.current?.showModal()
    setSearchOpen(true)
    input.current?.focus()
  }

  return <>
    <a href="#main" className="skip-link">Skip to content</a>
    <header className="site-header" data-home={isHome} data-scrolled={scrolled || !isHome}>
      <div className="header-inner shell">
        <Link ref={brandmark} to="/" className="brandmark" aria-label="Exotic Snacks Crate home">
          <img src={`${media}/brand/logo.webp`} width="246" height="256" alt="" />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {collectionNav.map(({ id, name }) => <NavLink key={id} to={`/collections/${id}`}>{name}</NavLink>)}
        </nav>
        <div className="header-actions">
          <button type="button" className="icon-link" onClick={openSearch} aria-label="Search products" aria-expanded={searchOpen} aria-controls="product-search">
            <Search size={21} />
          </button>
          <NavLink className="icon-link account-link" to="/account" aria-label="Account"><UserRound size={20} /></NavLink>
          <NavLink className="icon-link cart-link" to="/cart" aria-label={`Shopping cart, ${count} ${count === 1 ? 'item' : 'items'}`}>
            <ShoppingBag size={21} /><span className="cart-count" aria-hidden="true">{count}</span>
          </NavLink>
          <button type="button" className="icon-link menu-toggle" onClick={() => { menu.current?.showModal(); setMenuOpen(true) }}
            aria-label="Open menu" aria-expanded={menuOpen} aria-controls="mobile-navigation">
            <Menu size={24} />
          </button>
        </div>
        <span className="header-progress" aria-hidden="true" />
      </div>
    </header>
    <dialog className="mobile-dialog" id="mobile-navigation" ref={menu} aria-labelledby="menu-heading"
      onClose={() => setMenuOpen(false)} onClick={(event) => { if (event.target === event.currentTarget) closeMenu() }}>
      <div className="mobile-menu" data-lenis-prevent>
        <div className="mobile-menu-top">
          <p className="eyebrow" id="menu-heading">Shop collections</p>
          <button type="button" className="icon-link" onClick={closeMenu} aria-label="Close menu" autoFocus><X size={24} /></button>
        </div>
        <nav aria-label="Mobile navigation">
          {collectionNav.map(({ id, name }) => <NavLink key={id} to={`/collections/${id}`} onClick={closeMenu}>
            {name}<ArrowUpRight size={19} />
          </NavLink>)}
        </nav>
        <div className="mobile-menu-actions">
          <Link className="button button--cyan" to="/collections/all" onClick={closeMenu}>All products <ArrowUpRight size={18} /></Link>
          <Link className="text-link" to="/account" onClick={closeMenu}>Account</Link>
        </div>
      </div>
    </dialog>
    <dialog className="search-dialog" id="product-search" ref={search} aria-labelledby="search-heading"
      onClose={() => setSearchOpen(false)} onClick={(event) => { if (event.target === event.currentTarget) closeSearch() }}>
      <div className="search-panel" data-lenis-prevent>
        <div className="search-panel-top">
          <h2 className="display" id="search-heading">Find your snacks.</h2>
          <button type="button" className="icon-link" aria-label="Close search" onClick={closeSearch}><X size={22} /></button>
        </div>
        <form className="search-form" onSubmit={(event) => {
          event.preventDefault()
          closeSearch()
          navigate(query.trim() ? `/search?q=${encodeURIComponent(query.trim())}` : '/search')
        }}>
          <label className="sr-only" htmlFor="search-query">Search catalog</label>
          <input ref={input} id="search-query" type="search" value={query} onChange={(event) => setQuery(event.target.value)}
            placeholder="Try Oreo, melon, or drinks" autoComplete="off" />
          <button className="button button--cyan" type="submit"><Search size={18} /><span>Search</span></button>
        </form>
        {searchOpen && <SearchSuggestions query={query} onSelect={closeSearch} />}
      </div>
    </dialog>
  </>
}
