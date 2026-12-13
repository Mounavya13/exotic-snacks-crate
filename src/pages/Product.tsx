import { useState } from 'react'
import { ArrowUpRight, ChevronRight, ShoppingBag } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import { categoryArtwork, categoryFor, productImage, products, productsBySlug } from '../data/catalog'
import type { Product as CatalogProduct } from '../data/catalog'
import { ProductCard, ProductPrice } from '../components/ProductCard'
import { Quantity } from '../components/Quantity'
import { useCart } from '../cart'

function ProductDetail({ product }: { product: CatalogProduct }) {
  const [selected, setSelected] = useState(1)
  const [added, setAdded] = useState(false)
  const { lines, add } = useCart()
  const category = categoryFor(product.category)
  const reserved = lines.find((item) => item.slug === product.slug)?.quantity ?? 0
  const limit = Math.max(0, product.stock - reserved)
  const quantity = Math.min(selected, Math.max(1, limit))
  const related = products.filter((item) => item.category === product.category && item.slug !== product.slug).slice(0, 4)

  return <>
    <section className="product-page inner-content" aria-labelledby="product-name">
      <div className="shell">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link to="/collections">Collections</Link><ChevronRight size={15} />
          <Link to={`/collections/${category.id}`}>{category.name}</Link>
        </nav>
        <div className="product-layout">
          <div className={`product-plate tone--${categoryArtwork[category.id].color}`}>
            <img src={productImage(product.slug, 640)} srcSet={`${productImage(product.slug, 360)} 1x, ${productImage(product.slug, 640)} 2x`}
              width="600" height="600" alt={product.name} fetchPriority="high" />
          </div>
          <div className="product-detail">
            <p className="eyebrow">{category.name}</p>
            <h1 id="product-name" className="display">{product.name}</h1>
            <ProductPrice product={product} />
            <p className="stock-note">{product.stock > 0 ? 'In stock at last catalog update' : 'Out of stock at last catalog update'}</p>
            {product.description && <p className="detail-description">{product.description}</p>}
            {limit > 0 && <div className="purchase-controls">
              <Quantity value={quantity} max={limit} name={product.name} onChange={setSelected} />
              <button type="button" className="button button--ink" onClick={() => {
                add(product.slug, quantity, product.stock)
                setAdded(true)
                setSelected(1)
              }}><ShoppingBag size={17} /> Add to cart</button>
            </div>}
            {limit === 0 && reserved > 0 && <p>The available quantity is already in your cart.</p>}
            {(added || reserved > 0) && <Link to="/cart" className="text-link">View cart <ArrowUpRight size={16} /></Link>}
          </div>
        </div>
      </div>
    </section>
    {related.length > 0 && <section className="related inner-content" aria-labelledby="related-title"><div className="shell">
      <h2 className="display" id="related-title">You may also like.</h2>
      <div className="product-grid">{related.map((item) => <ProductCard product={item} key={item.slug} />)}</div>
    </div></section>}
  </>
}

export default function Product() {
  const { pathname } = useLocation()
  const slug = pathname.split('/').filter(Boolean).at(-1)!
  return <ProductDetail product={productsBySlug.get(slug)!} key={slug} />
}
