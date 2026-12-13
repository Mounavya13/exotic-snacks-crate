import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Globe2, Pause, Play, Sparkle } from 'lucide-react'
import { Link } from 'react-router'
import { media } from '../data/site'
import { heroProductImage, heroProducts } from '../hero/assets'
import { getMotionState, setMotionOverride, subscribeMotionChange } from '../motionPreference'
import type { MotionState } from '../motionPreference'

export function Hero() {
  const [motionState, setMotionState] = useState<MotionState>({
    osReduced: false,
    overrideFull: false,
    effectiveReduced: false,
  })

  useEffect(() => {
    const sync = () => setMotionState(getMotionState())
    sync()
    return subscribeMotionChange(sync)
  }, [])

  return <section id="top" className="hero" aria-labelledby="hero-title">
    <div className="hero-sky" aria-hidden="true" />
    <div className="hero-glow" aria-hidden="true" />
    <div className="hero-grid shell">
      <div className="hero-copy">
        <p className="eyebrow hero-kicker"><Globe2 size={17} /> International snacks &amp; drinks</p>
        <div className="hero-headlines">
          <h1 className="display hero-title" id="hero-title">
            <span>The world.</span><span>In a crate.</span>
          </h1>
          <p className="display hero-reveal" aria-hidden="true">
            <span>Uncrate</span><span>the unusual.</span>
          </p>
        </div>
        <div className="hero-subcopy">
          <p className="hero-description">We source unique and limited-edition snacks from around the globe so every order feels like discovery.</p>
          <div className="hero-captions" data-active="-1" aria-hidden="true">
            {heroProducts.map((product, index) => (
              <div key={product.slug} className="hero-caption" data-index={index} data-state="inactive">
                <p className="hero-caption-label">{product.categoryName}</p>
                <p className="hero-caption-name">{product.name}</p>
                {product.description && <p className="hero-caption-desc">{product.description}</p>}
              </div>
            ))}
          </div>
        </div>
        <Link className="button button--cyan hero-action" to="/collections">Explore collections <ArrowUpRight size={20} /></Link>
      </div>
      <div className="hero-scene" role="img" aria-label="A wooden Exotic Snacks Crate and packages of Lay’s, Fanta, Kit Kat, Pocky, Oreo and Pringles">
        <div className="hero-fallback" aria-hidden="true">
          <div className="hero-orbits">
            <div className="scene-orbit orbit-a" /><div className="scene-orbit orbit-b" />
            <span className="scene-cross cross-a">+</span><span className="scene-cross cross-b">+</span>
            <Sparkle className="scene-sparkle sparkle-a" /><Sparkle className="scene-sparkle sparkle-b" />
          </div>
          {heroProducts.map((product) => <div key={product.slug} className={`hero-snack snack--${product.id}`}>
            <picture>
              <source media="(max-width: 640px)" srcSet={heroProductImage(product, true)} />
              <img src={heroProductImage(product)} width="300" height="300" alt=""
                fetchPriority={product.id === 'chips' ? 'high' : undefined} decoding="async" />
            </picture>
          </div>)}
          <img className="hero-mascot" src={`${media}/brand/mascot.webp`} width="140" height="122" alt="" />
        </div>
      </div>
    </div>
    <div className="hero-bottom shell">
      <a href="#collections"><ArrowDown size={18} /><span>Scroll to explore</span></a>
      <span className="hero-bottom-rule" aria-hidden="true"><span /></span>
      {motionState.osReduced && (
        <button
          type="button"
          className="motion-toggle"
          aria-pressed={motionState.overrideFull}
          aria-label={motionState.overrideFull ? 'Animations enabled. Pause animations' : 'System reduced motion active. Enable animations'}
          title="System reduced motion is active. Toggle page animations."
          onClick={() => setMotionOverride(!motionState.overrideFull)}
        >
          {motionState.overrideFull ? 'Pause animations' : 'Enable animations'}
        </button>
      )}
    </div>
  </section>
}

const marquee = ['Global flavors', 'Rare finds', 'Exotic snacks', 'Limited editions']

export function Marquee() {
  const [paused, setPaused] = useState(false)
  const [inView, setInView] = useState(true)
  const [reduced, setReduced] = useState(false)
  const rail = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const sync = () => setReduced(getMotionState().effectiveReduced)
    sync()
    return subscribeMotionChange(sync)
  }, [])
  useEffect(() => {
    const node = rail.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '140px 0px', threshold: 0.01 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return <div className="marquee" ref={rail} data-paused={paused || !inView || reduced}>
    <p className="sr-only">{marquee.join(', ')}</p>
    <div className="marquee-track" aria-hidden="true">
      {[0, 1, 2, 3].map((item) => <span className="marquee-set" key={item}>
        {marquee.map((word) => <span key={word}>{word}<Sparkle size={23} fill="currentColor" /></span>)}
      </span>)}
    </div>
    <button type="button" className="marquee-toggle" aria-label={paused ? 'Play marquee' : 'Pause marquee'}
      onClick={() => setPaused((previous) => !previous)}>
      {paused ? <Play size={18} /> : <Pause size={18} />}
    </button>
  </div>
}
