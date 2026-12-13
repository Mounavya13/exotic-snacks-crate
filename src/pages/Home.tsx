import { useEffect, useRef } from 'react'
import { Hero, Marquee } from '../components/Hero'
import { CollectionDiscovery, ProductShowcase } from '../components/Discovery'
import { BrandStory, Finale } from '../components/Editorial'

export default function Home() {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const setting = window.matchMedia('(prefers-reduced-motion: reduce)')
    let generation = 0
    let stop: (() => void) | undefined
    let frame = 0
    function update() {
      const current = ++generation
      cancelAnimationFrame(frame)
      stop?.()
      stop = undefined
      if (setting.matches) return
      frame = requestAnimationFrame(() => {
        void import('../motion').then(({ startMotion }) => {
          if (current === generation && root.current) stop = startMotion(root.current)
        })
      })
    }
    update()
    setting.addEventListener('change', update)
    return () => {
      generation++
      cancelAnimationFrame(frame)
      stop?.()
      setting.removeEventListener('change', update)
    }
  }, [])

  return <div ref={root} className="home">
    <Hero />
    <Marquee />
    <CollectionDiscovery />
    <ProductShowcase />
    <BrandStory />
    <Finale />
  </div>
}
