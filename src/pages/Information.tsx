import { ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import pages from '../data/information.json'
import { verifiedStores } from '../data/locations'
import { email, emailUrl } from '../data/site'

function EmailText({ value }: { value: string }) {
  const text = value.split(email)
  return <>{text.map((part, index) => index === 0 ? part :
    <span key={index}><a href={emailUrl()}>{email}</a>{part}</span>
  )}</>
}

function Locations() {
  return <>
    <section className="inner-hero"><div className="shell">
      <p className="eyebrow"><MapPin size={17} /> Store directory</p>
      <h1 className="display inner-title">Locations.</h1>
      <p>Find Exotic Snacks Crate in person.</p>
    </div></section>
    <section className="inner-content"><div className="shell">
      {verifiedStores.map((store) => <article className="store-location" key={store.name}>
        <div className="store-pin"><MapPin size={32} /></div>
        <div><h2 className="display">{store.name}</h2><address>{store.address}</address></div>
        <div className="store-actions">
          <a className="button button--ink" href={store.directions}>Get directions <ArrowUpRight size={17} /></a>
          <a className="text-link" href={store.directory}>Mall directory <ArrowUpRight size={16} /></a>
        </div>
      </article>)}
      <Link to="/contact" className="text-link">Contact us <ArrowUpRight size={16} /></Link>
    </div></section>
  </>
}

function Careers() {
  return <>
    <section className="inner-hero"><div className="shell">
      <h1 className="display inner-title">Careers.</h1>
      <p>Get in touch about working with Exotic Snacks Crate.</p>
    </div></section>
    <section className="inner-content"><article className="shell document">
      <h2>Job application inquiries</h2>
      <p>Tell us your name, contact details, preferred location and relevant experience. Contact the team to ask about openings and how to apply.</p>
      <a className="button button--ink" href={emailUrl('Careers inquiry')}><Mail size={18} /> Ask about careers</a>
    </article></section>
  </>
}

export default function Information() {
  const path = useLocation().pathname.replace(/\/+$/, '')
  if (path === '/locations') return <Locations />
  if (path === '/careers') return <Careers />
  const page = pages[path as keyof typeof pages]
  return <>
    <section className="inner-hero">
      <div className="shell"><h1 className="display inner-title">{page.title}</h1><p>{page.subtitle}</p></div>
    </section>
    <section className="inner-content"><article className="shell document">
      {page.sections.map((section) => <section key={section.title}>
        <h2>{section.title}</h2>
        {section.blocks.map((block, index) => Array.isArray(block) ? <ul key={index}>
          {block.map((item) => <li key={item}><EmailText value={item} /></li>)}
        </ul> : <p key={index}><EmailText value={block} /></p>)}
      </section>)}
      {page.updated && <p className="updated">{page.updated.replace(/Contact us\.$/, '')}<Link to="/contact">Contact us</Link>.</p>}
      {path === '/contact' && <div className="contact-actions">
        <a className="button button--ink" href={emailUrl('Wholesale')}>Wholesale <ArrowUpRight size={16} /></a>
        <a className="button button--outline" href={emailUrl('Partnership')}>Partnership <ArrowUpRight size={16} /></a>
      </div>}
    </article></section>
  </>
}
