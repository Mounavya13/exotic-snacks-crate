import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Boxes, Sparkle } from 'lucide-react'
import { Link } from 'react-router'
import { categories, categoryArtwork, categoryFor, productImage, products, productsBySlug } from '../data/catalog'
import type { CollectionId, Product } from '../data/catalog'
import { getMotionState } from '../motionPreference'
import { ProductCard } from './ProductCard'

function HoverCollectionProduct({ product, index, activeIndex, onActivate }: {
  product: Product
  index: number
  activeIndex: number | null
  onActivate: (index: number | null) => void
}) {
  const [videoReady, setVideoReady] = useState(false)
  const container = useRef<HTMLDivElement>(null)
  const active = activeIndex === index
  const isBottle = product.category === 'drinks' && product.slug !== 'mountain-dew-trolli-cherry-lemon'
  const shifted = activeIndex !== null && !active
  const classes = [
    'feature-product',
    `feature-product--${index}`,
    active ? 'is-active' : '',
    shifted && index < activeIndex! ? 'is-shifted-left' : '',
    shifted && index > activeIndex! ? 'is-shifted-right' : '',
  ].filter(Boolean).join(' ')

  useEffect(() => { if (!active) setVideoReady(false) }, [active])

  useEffect(() => {
    if (product.category !== 'drinks') return
    const element = container.current!
    const image = element.querySelector('picture img') as HTMLImageElement
    // Effects use the contained photograph, not its larger layout box.
    const measure = () => {
      if (!image.naturalWidth) return
      const scale = Math.min(element.clientWidth / image.naturalWidth, element.clientHeight / image.naturalHeight)
      const width = image.naturalWidth * scale
      const height = image.naturalHeight * scale
      element.style.setProperty('--photo-width', `${width}px`)
      element.style.setProperty('--photo-height', `${height}px`)
      element.style.setProperty('--photo-left', `${(element.clientWidth - width) / 2}px`)
      element.style.setProperty('--photo-top', `${(element.clientHeight - height) / 2}px`)
    }
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    image.addEventListener('load', measure)
    measure()
    return () => { observer.disconnect(); image.removeEventListener('load', measure) }
  }, [product.category])

  return <div ref={container} className={classes} tabIndex={0} data-product={product.slug} data-hover-video={`${product.slug}-hover`}
    onMouseEnter={() => onActivate(index)}
    onFocus={() => onActivate(index)}
    onBlur={() => onActivate(null)}>
    {product.category === 'chips' ? <img className="chips-bag-closed" src="/rebuild-media/images/lays-closed-cutout.webp" alt={product.name} width="700" height="1000" /> : <picture>
      <source media="(max-width: 700px)" srcSet={`${productImage(product.slug, 240)} 1x, ${productImage(product.slug, 360)} 2x`} />
      <img src={productImage(product.slug, 360)} srcSet={`${productImage(product.slug, 360)} 1x, ${productImage(product.slug, 640)} 2x`}
        width="320" height="320" alt={product.name} loading="lazy" decoding="async" />
    </picture>}
    {product.category === 'drinks' && !isBottle && <span className="drink-opening" aria-hidden="true" />}
    {product.category === 'chips' && <img className="chips-bag-open" src="/rebuild-media/images/lays-open-cutout.webp" alt="" aria-hidden="true" decoding="sync" />}
    {product.category !== 'chips' && <img className={`product-opened product-opened--${product.category}${isBottle ? ' product-opened--bottle' : ''}`} src={`/rebuild-media/images/${product.slug}-${isBottle || ['pringles', 'oreo', 'pickle-kits'].includes(product.category) ? 'opened' : 'isolated'}.webp`} alt="" aria-hidden="true" decoding="sync" />}
    {active && product.category !== 'chips' && <video className={`feature-product-video${videoReady ? ' is-ready' : ''}`} muted playsInline autoPlay preload="auto"
      aria-hidden="true" onCanPlay={() => setVideoReady(true)} onError={() => setVideoReady(false)}>
      <source src={`/rebuild-media/videos/${product.slug}-hover.webm`} type="video/webm" />
      <source src={`/rebuild-media/videos/${product.slug}-hover.mp4`} type="video/mp4" />
    </video>}
  </div>
}

export function CollectionDiscovery() {
  const [selection, setSelection] = useState<CollectionId>('drinks')
  const [activeProduct, setActiveProduct] = useState<number | null>(null)
  const category = categoryFor(selection)
  const artwork = categoryArtwork[selection]
  const focusProducts = artwork.products.map((slug) => productsBySlug.get(slug)!)

  return <section className="collections section-pad" id="collections" aria-labelledby="collections-title">
    <div className="shell">
      <div className="section-heading" data-reveal>
        <div>
          <p className="eyebrow"><Boxes size={16} /> Collections</p>
          <h2 className="display section-title" id="collections-title">What are you<br className="desktop-break" /> craving?</h2>
        </div>
        <p>From limited-edition chips to international sodas, explore hard-to-find flavors by collection.</p>
      </div>
      <div className="collection-controls" role="group" aria-label="Choose a collection">
        {categories.map(({ id, name }) => <button type="button" key={id} aria-pressed={selection === id}
          aria-controls="collection-preview" onClick={() => { setSelection(id); setActiveProduct(null) }}>{name}</button>)}
      </div>
      <div id="collection-preview">
        <article key={selection} className={`collection-feature tone--${artwork.color}`}>
          <div className="feature-copy">
            <h3 className="display">{category.name}</h3>
            <Link className="button button--ink" to={`/collections/${selection}`}>Shop {category.name} <ArrowUpRight size={17} /></Link>
          </div>
          <div className={`feature-art feature-art--${selection}${focusProducts.length === 1 ? ' feature-art--single' : ''}`}
            data-active-product={activeProduct ?? undefined}
            onMouseLeave={() => setActiveProduct(null)}>
            <div className="feature-ring feature-ring--outer" aria-hidden="true"/>
            <div className="feature-ring feature-ring--inner" aria-hidden="true"/>
            <Sparkle className="feature-sparkle" size={34} aria-hidden="true"/>
            {focusProducts.map((product, index) => <HoverCollectionProduct key={product.slug} product={product} index={index}
              activeIndex={activeProduct} onActivate={setActiveProduct} />)}
          </div>
        </article>
      </div>
    </div>
  </section>
}

export function ProductShowcase() {
  const [edges, setEdges] = useState({ start: true, end: false })
  const track = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const row = track.current!
    const measure = () => setEdges({
      start: row.scrollLeft <= 2,
      end: row.scrollLeft + row.clientWidth >= row.scrollWidth - 2,
    })
    const resize = new ResizeObserver(measure)
    resize.observe(row)
    row.addEventListener('scroll', measure, { passive: true })
    measure()
    return () => { resize.disconnect(); row.removeEventListener('scroll', measure) }
  }, [])

  function page(direction: number) {
    const row = track.current!
    const motion = getMotionState().effectiveReduced ? 'instant' : 'smooth'
    row.scrollBy({ left: row.clientWidth * direction * 0.88, behavior: motion })
  }

  return <section className="catalog section-pad" id="catalog" aria-labelledby="catalog-title">
    <div className="shell">
      <div className="catalog-heading" data-reveal>
        <div><p className="eyebrow"><Sparkle size={16} /> The latest finds</p>
          <h2 id="catalog-title" className="display section-title">New products.</h2>
        </div>
        <Link to="/collections/all" className="text-link catalog-shop">Shop all products <ArrowUpRight size={18} /></Link>
      </div>
      <div className="catalog-toolbar">
        <div className="carousel-controls">
          <button type="button" disabled={edges.start} aria-label="Previous products" onClick={() => page(-1)}><ArrowLeft size={20} /></button>
          <button type="button" disabled={edges.end} aria-label="Next products" onClick={() => page(1)}><ArrowRight size={20} /></button>
        </div>
      </div>
      <div ref={track} className="product-track" data-lenis-prevent-horizontal tabIndex={0} role="region" aria-label="Product showcase">
        {products.slice(0, 8).map((product) => <ProductCard key={product.slug} product={product} />)}
      </div>
    </div>
  </section>
}

