import { useEffect, useRef } from 'react'
import { Hero, Marquee } from '../components/Hero'
import { CollectionDiscovery, ProductShowcase } from '../components/Discovery'
import { BrandStory, Finale } from '../components/Editorial'
import { getMotionState, subscribeMotionChange } from '../motionPreference'

export default function Home() {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let generation = 0
    let stop: (() => void) | undefined
    let frame = 0
    function update() {
      const current = ++generation
      cancelAnimationFrame(frame)
      stop?.()
      stop = undefined
      if (getMotionState().effectiveReduced) return
      frame = requestAnimationFrame(() => {
        void import('../motion').then(({ startMotion }) => {
          if (current === generation && root.current) stop = startMotion(root.current)
        })
      })
    }
    update()
    const unsubscribe = subscribeMotionChange(update)
    return () => {
      generation++
      cancelAnimationFrame(frame)
      stop?.()
      unsubscribe()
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
