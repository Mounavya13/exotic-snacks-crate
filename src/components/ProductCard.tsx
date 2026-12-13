import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { categoryArtwork, categoryFor, priceLabel, priceOf, productImage } from '../data/catalog'
import type { Product } from '../data/catalog'

export function ProductPrice({ product }: { product: Product }) {
  const current = priceOf(product)
  return <p className="product-price">{priceLabel(current)} <small>USD</small>
    {current !== product.price && <del>{priceLabel(product.price)}</del>}
  </p>
}

export function ProductCard({ product, availability = false }: { product: Product; availability?: boolean }) {
  return <article className={`product-card tone--${categoryArtwork[product.category].color}`}>
    <Link to={`/products/${product.slug}`}>
      <div className="product-art">
        <img src={productImage(product.slug, 240)}
          srcSet={`${productImage(product.slug, 240)} 1x, ${productImage(product.slug, 360)} 2x`}
          width="290" height="290" alt="" loading="lazy" decoding="async" />
        <span className="product-arrow" aria-hidden="true"><ArrowUpRight size={21} /></span>
      </div>
      <div className="product-info">
        <p className="eyebrow">{categoryFor(product.category).name}</p>
        <h3>{product.name}</h3>
        <ProductPrice product={product} />
        {availability && <p className="product-availability">{product.stock > 0 ? 'In stock at last catalog update' : 'Out of stock at last catalog update'}</p>}
      </div>
    </Link>
  </article>
}
