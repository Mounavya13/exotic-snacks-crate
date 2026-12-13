import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Boxes, Sparkle } from 'lucide-react'
import { Link } from 'react-router'
import { categories, categoryArtwork, categoryFor, productImage, products, productsBySlug } from '../data/catalog'
import type { CollectionId } from '../data/catalog'
import { getMotionState } from '../motionPreference'
import { ProductCard } from './ProductCard'

export function CollectionDiscovery() {
  const [selection, setSelection] = useState<CollectionId>('drinks')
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
          aria-controls="collection-preview" onClick={() => setSelection(id)}>{name}</button>)}
      </div>
      <div id="collection-preview">
        <article key={selection} className={`collection-feature tone--${artwork.color}`}>
          <div className="feature-copy">
            <h3 className="display">{category.name}</h3>
            <Link className="button button--ink" to={`/collections/${selection}`}>Shop {category.name} <ArrowUpRight size={17} /></Link>
          </div>
          <div className={`feature-art feature-art--${selection}${focusProducts.length === 1 ? ' feature-art--single' : ''}`}>
            <div className="feature-ring feature-ring--outer" aria-hidden="true"/>
            <div className="feature-ring feature-ring--inner" aria-hidden="true"/>
            <Sparkle className="feature-sparkle" size={34} aria-hidden="true"/>
            {focusProducts.map((product, index) => <picture key={product.slug} className={`feature-product feature-product--${index}`}>
              <source media="(max-width: 700px)" srcSet={`${productImage(product.slug, 240)} 1x, ${productImage(product.slug, 360)} 2x`} />
              <img src={productImage(product.slug, 360)} srcSet={`${productImage(product.slug, 360)} 1x, ${productImage(product.slug, 640)} 2x`}
                width="320" height="320" alt={product.name} loading="lazy" decoding="async" />
            </picture>)}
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

