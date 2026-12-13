import { ArrowUpRight, Trash2 } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import { useCart } from '../cart'
import { priceLabel, priceOf, productImage, productsBySlug } from '../data/catalog'
import { emailUrl } from '../data/site'
import { Quantity } from '../components/Quantity'
import { LivingMascot } from '../components/LivingMascot'

export default function Cart() {
  const { pathname } = useLocation()
  const checkout = pathname.replace(/\/+$/, '') === '/checkout'
  const { lines, update, remove } = useCart()
  const items = lines.flatMap((line) => {
    const product = productsBySlug.get(line.slug)
    return product ? [{ ...line, product }] : []
  })
  const subtotal = items.reduce((sum, { quantity, product }) => sum + Math.round(priceOf(product) * 100) * quantity, 0) / 100

  return <>
    <section className="inner-hero"><div className="shell">
      <h1 className="display inner-title">{checkout ? 'Checkout' : 'Shopping cart'}.</h1>
      {checkout && <p>Review the items saved in your cart.</p>}
    </div></section>
    <section className="inner-content"><div className="shell">
      {items.length === 0 ? <div className="store-status status-empty-wrap">
        <LivingMascot pose="empty" size="lg" />
        <div>
          <h2>Your cart is empty.</h2>
          <p>The crate is waiting for rare snacks and drinks from around the world.</p>
          <Link className="button button--ink" to="/collections">Explore collections <ArrowUpRight size={17} /></Link>
        </div>
      </div> : <div className="cart-layout">
        <ul className="cart-lines" aria-label="Cart items">
          {items.map(({ slug, quantity, product }) => <li className="cart-row" key={slug}>
            <Link to={`/products/${slug}`} className="cart-thumb" aria-hidden="true" tabIndex={-1}>
              <img src={productImage(slug, 240)} width="90" height="90" alt="" loading="lazy" />
            </Link>
            <div className="cart-line-info">
              <h2><Link to={`/products/${slug}`}>{product.name}</Link></h2>
              <p>{priceLabel(priceOf(product))} USD each</p>
              {checkout && <p>Quantity {quantity}</p>}
            </div>
            {checkout ? <strong>{priceLabel(Math.round(priceOf(product) * 100) * quantity / 100)}</strong> :
              <div className="cart-line-actions">
                <Quantity value={quantity} max={Math.max(1, product.stock)} name={product.name}
                  onChange={(value) => update(slug, value, product.stock)} />
                <button type="button" className="icon-link" onClick={() => remove(slug)} aria-label={`Remove ${product.name}`}><Trash2 size={18} /></button>
              </div>}
          </li>)}
        </ul>
        <aside className="cart-summary" aria-label="Order summary">
          <h2>Order summary</h2>
          <p className="subtotal"><span>Estimated subtotal</span><strong>{priceLabel(subtotal)} USD</strong></p>
          {checkout ? <>
            <p>Online checkout is currently unavailable. Shipping, taxes, prices and availability require confirmation before payment.</p>
            <a className="button button--ink" href={emailUrl('Order inquiry')}>Contact us about ordering <ArrowUpRight size={16} /></a>
            <Link className="text-link" to="/cart">Back to cart</Link>
          </> : <>
            <p>Based on the latest catalog snapshot. Shipping and taxes are excluded.</p>
            <Link className="button button--ink" to="/checkout">Review checkout <ArrowUpRight size={17} /></Link>
          </>}
        </aside>
      </div>}
    </div></section>
  </>
}
