import { ArrowUpRight, Mail, UserRound } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import { emailUrl } from '../data/site'

const titles: Record<string, string> = {
  '/sign-in': 'Sign in', '/sign-up': 'Create an account', '/profile': 'Profile', '/orders': 'Order history', '/order-success': 'Order status',
}

export default function Account() {
  const path = useLocation().pathname.replace(/\/+$/, '')
  const title = titles[path] ?? 'Account'
  return <>
    <section className="inner-hero"><div className="shell">
      <p className="eyebrow"><UserRound size={17} /> Customer account</p>
      <h1 className="display inner-title">{title}.</h1>
    </div></section>
    <section className="inner-content"><div className="shell">
      <div className="store-status">
        <h2>{path === '/order-success' ? 'Order confirmation is unavailable.' : 'Account services are currently unavailable.'}</h2>
        <p>Contact Exotic Snacks Crate for help with your account or an existing order.</p>
        <a className="button button--ink" href={emailUrl('Account or order support')}><Mail size={17} /> Email support</a>
        <Link className="text-link" to="/collections">Continue browsing <ArrowUpRight size={16} /></Link>
      </div>
    </div></section>
  </>
}

