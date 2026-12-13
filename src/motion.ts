import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { SceneSize } from './hero/assets'
import type { mountCrateScene } from './hero/scene'

gsap.registerPlugin(ScrollTrigger)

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
    const controller = new AbortController()
    let scene: CrateScene | undefined
    let visible = false
    let requested = false
    let idle: number | undefined
    let timeline: gsap.core.Timeline | undefined
    const distance = () => Math.round(innerHeight * (size === 'desktop' ? 2.14 : size === 'tablet' ? 1.25 : .82))

    const heroMotion = gsap.context(() => {
      const sync = () => scene?.seek(timeline?.progress() ?? 0)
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
        .fromTo(select('.hero-reveal'), { yPercent: 12, autoAlpha: 0 }, {
          yPercent: 0, autoAlpha: 1, duration: .19, ease: 'power2.out', immediateRender: false,
        }, .66)
        .to(select('.hero-copy'), { y: -13, duration: .05, ease: 'none' }, .95)
    }, hero)

    function fallback() {
      controller.abort()
      delete stage.dataset.renderer
      scene?.dispose()
      scene = undefined
      heroMotion.revert()
      timeline = undefined
      stage.dataset.renderer = 'fallback'
      ScrollTrigger.refresh()
    }

    function requestScene() {
      if (requested || !visible || controller.signal.aborted) return
      requested = true
      void import('./hero/scene').then(async ({ mountCrateScene }) => {
        if (controller.signal.aborted) return
        const result = await mountCrateScene(stage, size, controller.signal, fallback)
        if (controller.signal.aborted) { result?.dispose(); return }
        if (!result) { fallback(); return }
        scene = result
        scene.setVisible(visible)
        scene.seek(timeline?.progress() ?? 0)
      }).catch(() => { if (!controller.signal.aborted) fallback() })
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      scene?.setVisible(visible)
      if (visible && !requested && idle === undefined) {
        idle = window.requestIdleCallback
          ? window.requestIdleCallback(() => { idle = undefined; requestScene() }, { timeout: 480 })
          : window.setTimeout(() => { idle = undefined; requestScene() }, 32)
      }
    })
    observer.observe(hero)
    window.addEventListener('scroll', requestScene, { passive: true })
    const refresh = requestAnimationFrame(() => ScrollTrigger.refresh())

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
      scene?.dispose()
      delete stage.dataset.renderer
    }
  })

  return () => match.revert()
}

