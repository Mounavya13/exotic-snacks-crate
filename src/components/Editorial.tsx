import { ArrowUpRight, Globe2, Sparkle } from 'lucide-react'
import { Link } from 'react-router'
import { collectionNav } from '../data/categories'
import { productImage } from '../data/catalog'
import { copyright, email, emailUrl, media, policies, story } from '../data/site'
import { LivingMascot } from './LivingMascot'

export function BrandStory() {
  return <section id="story" className="story section-pad" aria-labelledby="story-title">
    <div className="shell story-grid">
      <div className="story-intro" data-reveal>
        <p className="eyebrow"><Globe2 size={17} /> About us</p>
        <h2 className="display section-title" id="story-title">For the<br /> flavor curious.</h2>
        <p className="story-lede">Curating rare snacks and drinks from around the world.</p>
        <Link className="text-link" to="/about">Get to know us <ArrowUpRight size={17} /></Link>
      </div>
      <figure className="story-figure" data-story-image>
        <img src={`${media}/images/original-campaign-540.webp`}
          srcSet={`${media}/images/original-campaign-540.webp 540w, ${media}/images/original-campaign-960.webp 960w`}
          sizes="(max-width: 760px) 88vw, 45vw" width="960" height="720"
          alt="Exotic Snacks Crate campaign artwork with the brand mascot and an assortment of snacks and drinks"
          loading="lazy" decoding="async" />
      </figure>
      <div className="story-details" data-reveal>
        {story.map(({ title, text }) => <div key={title} className="story-detail"><h3>{title}</h3><p>{text}</p></div>)}
      </div>
    </div>
  </section>
}

export function Finale() {
  return <section className="footer-finale" aria-labelledby="finale-title">
    <div className="shell finale-inner" data-reveal>
      <div>
        <h2 id="finale-title" className="display">Meet your next<br /> favorite snack.</h2>
        <Link className="button button--cyan" to="/collections/all">Shop all products <ArrowUpRight size={19} /></Link>
      </div>
      <div className="finale-art" aria-hidden="true">
        <Sparkle className="finale-sparkle" size={40} />
        <img src={productImage('pocky-mint', 360)} width="260" height="300" alt="" loading="lazy" decoding="async" />
        <img src={productImage('oreo-blueberry-and-raspberry-flavor', 360)} width="300" height="160" alt="" loading="lazy" decoding="async" />
      </div>
    </div>
  </section>
}

export function Footer() {
  return <footer className="site-footer">
    <LivingMascot pose="footer-edge" />
    <div className="shell footer-links">
      <div className="footer-brand">
        <Link to="/" aria-label="Exotic Snacks Crate home"><img src={`${media}/brand/logo.webp`} width="110" height="100" alt="" loading="lazy" /></Link>
        <a href={emailUrl()}>{email}</a>
      </div>
      <div>
        <p className="eyebrow">Collections</p>
        {collectionNav.map(({ id, name }) => <Link key={id} to={`/collections/${id}`}>{name}</Link>)}
      </div>
      <div>
        <p className="eyebrow">Company</p>
        <Link to="/about">About us</Link>
        <Link to="/contact">Contact information</Link>
        <Link to="/locations">Locations</Link>
        <Link to="/careers">Careers</Link>
      </div>
      <div>
        <p className="eyebrow">Policies</p>
        {policies.map(({ path, label }) => <Link key={path} to={path}>{label}</Link>)}
      </div>
    </div>
    <div className="shell footer-bottom">
      <small>{copyright}</small>
      <a href="#main">Back to top <ArrowUpRight size={15} /></a>
    </div>
  </footer>
}
