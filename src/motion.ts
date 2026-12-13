import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { SceneSize } from './hero/assets'
import { activeCaptionIndex } from './hero/choreography'
import type { mountCrateScene } from './hero/scene'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })

type CrateScene = NonNullable<Awaited<ReturnType<typeof mountCrateScene>>>

export function startMotion(root: HTMLElement) {
  const match = gsap.matchMedia(root)
  const select = gsap.utils.selector(root)

  match.add({
    desktop: '(min-width: 1001px)',
    tablet: '(min-width: 641px) and (max-width: 1000px)',
    mobile: '(max-width: 640px)',
  }, ({ conditions }) => {
    const size: SceneSize = conditions?.desktop ? 'desktop' : conditions?.tablet ? 'tablet' : 'mobile'
    const hero: HTMLElement = select('.hero')[0]
    const stage: HTMLElement = select('.hero-scene')[0]
    const captionsHost = select('.hero-captions')[0] as HTMLElement | undefined
    const captionNodes = select('.hero-caption') as HTMLElement[]
    const controller = new AbortController()
    let scene: CrateScene | undefined
    let visible = false
    let requested = false
    let idle: number | undefined
    let timeline: gsap.core.Timeline | undefined
    let fallback2DMotion: gsap.Context | undefined
    let currentCaption = -1
    const distance = () => Math.round(innerHeight * (size === 'desktop' ? 2.14 : size === 'tablet' ? 1.25 : .82))

    function syncCaption(progress: number) {
      const idx = activeCaptionIndex(progress, size)
      if (idx === currentCaption) return
      currentCaption = idx
      if (captionsHost) captionsHost.dataset.active = String(idx)
      captionNodes.forEach((node, i) => {
        node.dataset.state = i === idx ? 'active' : 'inactive'
      })
    }

    function syncStageMix(progress: number) {
      const t = Math.min(1, Math.max(0, (progress - 0.002) / 0.043))
      const mix = t * t * (3 - 2 * t)
      stage.style.setProperty('--reveal-mix', mix.toFixed(4))
    }

    const heroMotion = gsap.context(() => {
      const sync = () => {
        const p = timeline?.progress() ?? 0
        scene?.seek(p)
        syncStageMix(p)
        syncCaption(p)
      }
      timeline = gsap.timeline({
        onUpdate: sync,
        scrollTrigger: {
          id: 'opening-crate',
          trigger: hero,
          start: 'top top',
          end: () => '+=' + distance(),
          pin: true,
          pinSpacing: true,
          scrub: true,
          invalidateOnRefresh: true,
          onRefresh: sync,
        },
      })
      timeline
        .to(select('.hero-bottom-rule span'), { scaleX: 1, duration: 1, ease: 'none' }, 0)
        .to(select('.hero-sky'), { xPercent: -3, yPercent: -4, duration: 1, ease: 'none' }, 0)
        .to(select('.hero-glow'), { xPercent: 5, yPercent: -2, duration: .85, ease: 'none' }, 0)
        .to(select('.hero-title'), { opacity: .44, yPercent: -13, duration: .25, ease: 'power1.inOut' }, .16)
        .to(select('.hero-title'), { opacity: 0, duration: .10, ease: 'power1.inOut' }, .56)
        .to(select('.hero-description'), { opacity: 0, y: -6, duration: .08, ease: 'power1.inOut' }, .34)
        .fromTo(select('.hero-reveal'), { yPercent: 12, autoAlpha: 0 }, {
          yPercent: 0, autoAlpha: 1, duration: .19, ease: 'power2.out', immediateRender: false,
        }, .66)
        .to(select('.hero-copy'), { y: -13, duration: .05, ease: 'none' }, .95)
    }, hero)

    function bind2DFallback() {
      if (fallback2DMotion || !timeline) return
      fallback2DMotion = gsap.context(() => {
        const snacks = select('.hero-snack') as HTMLElement[]
        const spreads = [
          { x: -34, y: -42, r: -10 },
          { x: -8, y: -56, r: 8 },
          { x: 32, y: -38, r: 12 },
          { x: 22, y: -48, r: -7 },
          { x: 36, y: -18, r: 11 },
          { x: -24, y: -46, r: -12 },
        ]
        timeline!.to(select('.hero-mascot'), { y: -14, scale: 1.06, rotation: 3, duration: 0.45, ease: 'power1.inOut' }, 0.15)
        timeline!.to(select('.orbit-a'), { rotation: 18, scale: 1.07, duration: 0.75, ease: 'none' }, 0.1)
        timeline!.to(select('.orbit-b'), { rotation: -22, scale: 1.05, duration: 0.75, ease: 'none' }, 0.1)
        snacks.forEach((snack, index) => {
          const d = spreads[index % spreads.length]
          timeline!.to(snack, {
            xPercent: d.x,
            yPercent: d.y,
            rotation: d.r,
            scale: 1.08,
            duration: 0.46,
            ease: 'power2.out',
          }, 0.34 + index * 0.03)
        })
      }, stage)
    }

    function fallback(reason?: unknown) {
      if (import.meta.env.DEV && reason) {
        console.warn('[hero] WebGL unavailable, activating scroll-driven 2D fallback:', reason)
      }
      controller.abort()
      scene?.dispose()
      scene = undefined
      stage.dataset.renderer = 'fallback'
      // Keep pinned ScrollTrigger choreography alive with lightweight 2D product motion
      bind2DFallback()
      ScrollTrigger.refresh()
    }

    function syncViewportVisible() {
      const rect = hero.getBoundingClientRect()
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        visible = true
      }
      return visible
    }

    function requestScene() {
      if (requested || controller.signal.aborted) return
      if (!visible && !syncViewportVisible()) return
      requested = true
      void import('./hero/scene').then(async ({ mountCrateScene }) => {
        if (controller.signal.aborted) return
        const result = await mountCrateScene(stage, size, controller.signal, () => fallback('WebGL context lost'))
        if (controller.signal.aborted) { result?.dispose(); return }
        if (!result) { fallback('WebGL context unavailable'); return }
        scene = result
        scene.setVisible(syncViewportVisible())
        const p = timeline?.progress() ?? 0
        scene.seek(p)
        syncStageMix(p)
        syncCaption(p)
      }).catch((err) => {
        if (!controller.signal.aborted) fallback(err)
      })
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      scene?.setVisible(visible)
      if (visible && !requested && idle === undefined) {
        idle = window.requestIdleCallback
          ? window.requestIdleCallback(() => { idle = undefined; requestScene() }, { timeout: 220 })
          : window.setTimeout(() => { idle = undefined; requestScene() }, 16)
      }
    })
    observer.observe(hero)
    if (syncViewportVisible() && !requested) {
      idle = window.requestIdleCallback
        ? window.requestIdleCallback(() => { idle = undefined; requestScene() }, { timeout: 180 })
        : window.setTimeout(() => { idle = undefined; requestScene() }, 16)
    }
    window.addEventListener('scroll', requestScene, { passive: true })
    window.addEventListener('touchstart', requestScene, { passive: true })
    const refresh = requestAnimationFrame(() => ScrollTrigger.refresh())
    void document.fonts?.ready.then(() => { if (!controller.signal.aborted) ScrollTrigger.refresh() })

    select('[data-reveal]').forEach((element: HTMLElement) => {
      gsap.from(element, {
        y: size === 'desktop' ? 29 : 13,
        duration: .65,
        ease: 'power2.out',
        scrollTrigger: { trigger: element, start: 'top 90%', once: true },
      })
    })

    return () => {
      controller.abort()
      cancelAnimationFrame(refresh)
      if (idle !== undefined) {
        if (window.cancelIdleCallback) window.cancelIdleCallback(idle)
        else window.clearTimeout(idle)
      }
      observer.disconnect()
      window.removeEventListener('scroll', requestScene)
      window.removeEventListener('touchstart', requestScene)
      fallback2DMotion?.revert()
      heroMotion.revert()
      scene?.dispose()
      stage.style.removeProperty('--reveal-mix')
      delete stage.dataset.renderer
    }
  })

  return () => match.revert()
}
