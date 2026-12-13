import { useMemo, useState } from 'react'
import { ArrowDown, ArrowUpRight, Boxes } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import { categories, categoryArtwork, priceOf, productImage, products, productsBySlug, searchProducts } from '../data/catalog'
import type { Category, Product } from '../data/catalog'
import { ProductCard } from '../components/ProductCard'
import { media } from '../data/site'

type Sort = 'recent' | 'alphabetical' | 'price-asc' | 'price-desc'

function CollectionProducts({ category }: { category?: Category }) {
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<Sort>('recent')
  const [onlyStock, setOnlyStock] = useState(false)
  const [visible, setVisible] = useState(16)
  const range = category ? products.filter((product) => product.category === category.id) : products
  const title = category?.name ?? 'All products'
  const art = category ? categoryArtwork[category.id] : undefined
  const picks = art ? art.products.slice(0, 3).map((slug) => productsBySlug.get(slug)!) : []
  const results = useMemo(() => {
    const matches = category ? searchProducts(query).filter((item) => item.category === category.id) : searchProducts(query)
    const items = onlyStock ? matches.filter((item) => item.stock > 0) : matches
    const comparators: Record<Exclude<Sort, 'recent'>, (a: Product, b: Product) => number> = {
      alphabetical: (a, b) => a.name.localeCompare(b.name),
      'price-asc': (a, b) => priceOf(a) - priceOf(b),
      'price-desc': (a, b) => priceOf(b) - priceOf(a),
    }
    return sort === 'recent' ? items : [...items].sort(comparators[sort])
  }, [category, onlyStock, query, sort])

  return <>
    <section className={`inner-hero collection-hero ${art ? 'tone--' + art.color : ''}`} aria-labelledby="collection-heading">
      <div className="shell inner-split">
        <div><p className="eyebrow"><Boxes size={16} /> Snack collections</p>
          <h1 className="display inner-title" id="collection-heading">{title}.</h1>
          <p>{range.length} {range.length === 1 ? 'product' : 'products'} in this collection.</p>
          <a className="button button--cyan" href="#collection-products">Browse products <ArrowDown size={17} /></a>
        </div>
        {picks.length > 0 && <div className={`inner-packages ${picks.length === 1 ? 'inner-packages--single' : ''}`}>
          {picks.map((product) => <img key={product.slug} src={productImage(product.slug, 360)}
            width="360" height="360" alt={product.name} decoding="async" />)}
        </div>}
      </div>
    </section>
    <section id="collection-products" className="inner-content">
      <div className="shell">
        <div className="grid-toolbar">
          <div><label htmlFor="collection-filter">Filter products</label><input id="collection-filter" type="search" value={query}
            onChange={(event) => { setQuery(event.target.value); setVisible(16) }} /></div>
          <div><label htmlFor="collection-sort">Sort by</label><select id="collection-sort" value={sort} onChange={(event) => { setSort(event.target.value as Sort); setVisible(16) }}>
            <option value="recent">Newest first</option><option value="alphabetical">Alphabetical</option>
            <option value="price-asc">Price low to high</option><option value="price-desc">Price high to low</option>
          </select></div>
          <label className="checkbox-control"><input type="checkbox" checked={onlyStock}
            onChange={(event) => { setOnlyStock(event.target.checked); setVisible(16) }} /> In stock</label>
        </div>
        <p className="result-count" role="status">{results.length} {results.length === 1 ? 'product' : 'products'}</p>
        {results.length ? <div className="product-grid">{results.slice(0, visible).map((product) =>
          <ProductCard key={product.slug} product={product} availability />,
        )}</div> : <p>No products match these filters.</p>}
        {results.length > visible && <button type="button" className="button button--outline grid-more"
          onClick={() => setVisible(visible + 16)}>Show more products</button>}
        {category && art?.sourceArt && <figure className="collection-artwork">
          <img src={`${media}/categories/${category.id}.webp`} alt={`${category.name} collection artwork from Exotic Snacks Crate`}
            width={art.sourceArt[0]} height={art.sourceArt[1]} loading="lazy" decoding="async" />
        </figure>}
      </div>
    </section>
  </>
}

export default function Collection() {
  const { pathname } = useLocation()
  const slug = pathname.split('/').filter(Boolean)[1]
  if (slug) return <CollectionProducts key={slug} category={categories.find((category) => category.id === slug)} />

  return <>
    <section className="inner-hero"><div className="shell">
      <p className="eyebrow"><Boxes size={16} /> Browse by collection</p>
      <h1 className="display inner-title">Explore the crate.</h1>
      <Link to="/collections/all" className="button button--cyan">Shop all products <ArrowUpRight size={17} /></Link>
    </div></section>
    <section className="inner-content"><div className="shell collection-grid">
      {categories.map((category) => {
        const art = categoryArtwork[category.id]
        const product = productsBySlug.get(art.products[0])!
        const total = products.filter((item) => item.category === category.id).length
        return <Link to={`/collections/${category.id}`} key={category.id} className={`collection-tile tone--${art.color}`}>
          <img src={productImage(product.slug, 360)} width="360" height="360" alt="" loading="lazy" decoding="async" />
          <div><h2 className="display">{category.name}</h2><p>{total} {total === 1 ? 'product' : 'products'}</p></div>
          <ArrowUpRight size={23} />
        </Link>
      })}
    </div></section>
  </>
}
