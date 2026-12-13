import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

export default function NotFound() {
  return <section className="inner-hero">
    <div className="shell">
      <p className="eyebrow">404</p>
      <h1 className="display inner-title">Page not found.</h1>
      <p>The page may have moved. You can still explore the snack collections.</p>
      <Link className="button button--cyan" to="/collections">Browse collections <ArrowUpRight size={19} /></Link>
    </div>
  </section>
}
