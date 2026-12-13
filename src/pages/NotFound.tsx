import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { LivingMascot } from '../components/LivingMascot'

export default function NotFound() {
  return <section className="inner-hero">
    <div className="shell notfound-split">
      <div>
        <p className="eyebrow">404</p>
        <h1 className="display inner-title">Page not found.</h1>
        <p>The page may have moved, but our crate is still stocked with international finds.</p>
        <div className="notfound-actions">
          <Link className="button button--cyan" to="/">Return home <ArrowUpRight size={19} /></Link>
          <Link className="button button--outline" style={{ color: 'var(--cream)', borderColor: 'rgba(255,255,255,0.42)' }} to="/collections">
            Browse collections <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
      <LivingMascot pose="lost" size="lg" />
    </div>
  </section>
}
