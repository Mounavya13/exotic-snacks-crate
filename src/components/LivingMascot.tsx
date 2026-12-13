import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { getMotionState, subscribeMotionChange } from '../motionPreference'

export type MascotPoseKind = 'empty' | 'lost' | 'footer-edge'
export type MascotSize = 'sm' | 'md' | 'lg'
export type FooterMascotPhase = 'waiting' | 'walking' | 'sitting' | 'waving' | 'settled'

interface LivingMascotProps {
  pose?: MascotPoseKind
  size?: MascotSize
  className?: string
}

export function LivingMascot({ pose = 'footer-edge', size = 'md', className = '' }: LivingMascotProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const { pathname, key: locationKey } = useLocation()
  const [phase, setPhase] = useState<FooterMascotPhase>(pose === 'footer-edge' ? 'waiting' : 'settled')

  useEffect(() => {
    if (pose !== 'footer-edge') return
    const node = hostRef.current
    if (!node) return

    let observer: IntersectionObserver | undefined
    let active = false
    let rafA = 0
    let rafB = 0
    const timers: number[] = []
    const target = node.closest('footer') ?? node

    function clearTimers() {
      window.cancelAnimationFrame(rafA)
      window.cancelAnimationFrame(rafB)
      rafA = 0
      rafB = 0
      while (timers.length) window.clearTimeout(timers.pop())
    }

    function clearPlayback() {
      observer?.disconnect()
      observer = undefined
      clearTimers()
      active = false
    }

    function playSequence() {
      if (active) return
      active = true
      clearTimers()
      const isMobile = window.matchMedia('(max-width: 760px)').matches
      const walkMs = isMobile ? 1400 : 2200
      // Double-RAF guarantees initial 'waiting' left position commits before CSS walk transition
      rafA = window.requestAnimationFrame(() => {
        rafB = window.requestAnimationFrame(() => {
          setPhase('walking')
          timers.push(window.setTimeout(() => setPhase('sitting'), walkMs))
          timers.push(window.setTimeout(() => setPhase('waving'), walkMs + 550))
          timers.push(window.setTimeout(() => setPhase('settled'), walkMs + 1950))
        })
      })
    }

    function resetSequence() {
      if (!active) return
      clearTimers()
      active = false
      setPhase('waiting')
    }

    function initObserver() {
      clearPlayback()
      if (getMotionState().effectiveReduced) {
        setPhase('settled')
        return
      }
      setPhase('waiting')

      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) {
            resetSequence()
            return
          }
          if (!active && (entry.intersectionRatio >= 0.12 || entry.boundingClientRect.top < window.innerHeight * 0.9)) {
            playSequence()
          }
        },
        { threshold: [0, 0.12] },
      )
      observer.observe(target)
    }

    initObserver()
    const unsubscribe = subscribeMotionChange(initObserver)

    return () => {
      clearPlayback()
      unsubscribe()
    }
  }, [pose, pathname, locationKey])

  const svg = (
    <svg
      className="mascot-svg"
      viewBox="0 0 220 228"
      width="220"
      height="228"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Standing/Walking Legs (hidden smoothly once seated on boundary) */}
      <g className="mascot-legs-standing">
        <g className="mascot-leg mascot-leg--left" style={{ transformOrigin: '90px 132px' }}>
          <path d="M81 124 L99 124 L102 140 L79 140 Z" fill="#261d3a" stroke="#090611" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M90 138 L88 166" stroke="#090611" strokeWidth="15" strokeLinecap="round" />
          <path d="M90 138 L88 166" stroke="#261d3a" strokeWidth="9.5" strokeLinecap="round" />
          <g className="mascot-sneaker">
            <rect x="61" y="175" width="44" height="11" rx="5.5" fill="#f7f5fc" stroke="#090611" strokeWidth="3.5" />
            <path d="M65 185 H101" stroke="#01ced1" strokeWidth="3" strokeLinecap="round" />
            <path d="M74 162 C74 156, 98 156, 99 164 L102 177 H70 Z" fill="#221a34" stroke="#090611" strokeWidth="3.5" strokeLinejoin="round" />
            <rect x="85" y="164" width="13" height="11" rx="3" fill="#01ced1" stroke="#090611" strokeWidth="2.5" />
            <rect x="75" y="156" width="12" height="8" rx="3" fill="#01ced1" stroke="#090611" strokeWidth="2.5" />
            <path d="M62 177 C62 167, 78 166, 80 177 Z" fill="#f9f7fe" stroke="#090611" strokeWidth="3.2" />
            <path d="M74 166 H81 M73 170 H80" stroke="#f9f7fe" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        </g>

        <g className="mascot-leg mascot-leg--right" style={{ transformOrigin: '130px 132px' }}>
          <path d="M121 124 L139 124 L141 140 L118 140 Z" fill="#261d3a" stroke="#090611" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M130 138 L132 166" stroke="#090611" strokeWidth="15" strokeLinecap="round" />
          <path d="M130 138 L132 166" stroke="#261d3a" strokeWidth="9.5" strokeLinecap="round" />
          <g className="mascot-sneaker">
            <rect x="115" y="175" width="44" height="11" rx="5.5" fill="#f7f5fc" stroke="#090611" strokeWidth="3.5" />
            <path d="M119 185 H155" stroke="#01ced1" strokeWidth="3" strokeLinecap="round" />
            <path d="M121 164 C122 156, 146 156, 146 162 L150 177 H118 Z" fill="#221a34" stroke="#090611" strokeWidth="3.5" strokeLinejoin="round" />
            <rect x="122" y="164" width="13" height="11" rx="3" fill="#01ced1" stroke="#090611" strokeWidth="2.5" />
            <rect x="133" y="156" width="12" height="8" rx="3" fill="#01ced1" stroke="#090611" strokeWidth="2.5" />
            <path d="M140 177 C142 166, 158 167, 158 177 Z" fill="#f9f7fe" stroke="#090611" strokeWidth="3.2" />
            <path d="M139 166 H146 M140 170 H147" stroke="#f9f7fe" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        </g>
      </g>

      {/* Authentic Sitting Legs (knees bent at boundary y=186, shins & sneakers dangling below y=186..226) */}
      <g className="mascot-legs-sitting">
        <g className="mascot-sit-leg mascot-sit-leg--left" style={{ transformOrigin: '91px 183px' }}>
          <ellipse cx="91" cy="184" rx="10" ry="7" fill="#261d3a" stroke="#090611" strokeWidth="3.2" />
          <path d="M91 186 L89 208" stroke="#090611" strokeWidth="15" strokeLinecap="round" />
          <path d="M91 186 L89 208" stroke="#261d3a" strokeWidth="9.5" strokeLinecap="round" />
          <g transform="translate(0, 34) rotate(-8 89 180)">
            <rect x="65" y="177" width="38" height="10" rx="5" fill="#f7f5fc" stroke="#090611" strokeWidth="3.2" />
            <path d="M69 186 H99" stroke="#01ced1" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M76 165 C76 160, 96 160, 97 166 L99 179 H72 Z" fill="#221a34" stroke="#090611" strokeWidth="3.2" strokeLinejoin="round" />
            <rect x="85" y="167" width="11" height="10" rx="2.5" fill="#01ced1" stroke="#090611" strokeWidth="2.2" />
            <rect x="77" y="160" width="10" height="7" rx="2.5" fill="#01ced1" stroke="#090611" strokeWidth="2.2" />
            <path d="M66 179 C66 170, 79 169, 81 179 Z" fill="#f9f7fe" stroke="#090611" strokeWidth="3" />
          </g>
        </g>

        <g className="mascot-sit-leg mascot-sit-leg--right" style={{ transformOrigin: '129px 183px' }}>
          <ellipse cx="129" cy="184" rx="10" ry="7" fill="#261d3a" stroke="#090611" strokeWidth="3.2" />
          <path d="M129 186 L131 208" stroke="#090611" strokeWidth="15" strokeLinecap="round" />
          <path d="M129 186 L131 208" stroke="#261d3a" strokeWidth="9.5" strokeLinecap="round" />
          <g transform="translate(0, 34) rotate(8 131 180)">
            <rect x="117" y="177" width="38" height="10" rx="5" fill="#f7f5fc" stroke="#090611" strokeWidth="3.2" />
            <path d="M121 186 H151" stroke="#01ced1" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M123 166 C124 160, 144 160, 144 165 L148 179 H121 Z" fill="#221a34" stroke="#090611" strokeWidth="3.2" strokeLinejoin="round" />
            <rect x="124" y="167" width="11" height="10" rx="2.5" fill="#01ced1" stroke="#090611" strokeWidth="2.2" />
            <rect x="133" y="160" width="10" height="7" rx="2.5" fill="#01ced1" stroke="#090611" strokeWidth="2.2" />
            <path d="M139 179 C141 169, 154 170, 154 179 Z" fill="#f9f7fe" stroke="#090611" strokeWidth="3" />
          </g>
        </g>
      </g>

      {/* Upper body rig (lowers 56px in SVG coordinates when transitioning from standing to sitting on ledge y=186) */}
      <g className="mascot-upper-rig">
        <g className="mascot-arm mascot-arm--left" style={{ transformOrigin: '60px 88px' }}>
          <path d="M60 88 Q42 96 36 114" stroke="#090611" strokeWidth="15" strokeLinecap="round" />
          <path d="M60 88 Q42 96 36 114" stroke="#261d3a" strokeWidth="9.5" strokeLinecap="round" />
          <g className="mascot-glove mascot-glove--left" style={{ transformOrigin: '36px 114px' }}>
            <ellipse cx="36" cy="113" rx="10" ry="6" transform="rotate(-24 36 113)" fill="#f8f6fc" stroke="#100914" strokeWidth="3.2" />
            <path d="M24 116 C16 122, 16 135, 25 140 C32 144, 42 138, 43 128 C44 121, 36 114, 24 116 Z" fill="#f8f6fc" stroke="#100914" strokeWidth="3.2" />
            <path d="M21 135 L16 142 M26 139 L23 146 M32 139 L31 146" stroke="#100914" strokeWidth="3" strokeLinecap="round" />
            <path d="M26 122 L28 128 M31 121 L32 127 M36 122 L35 128" stroke="#100914" strokeWidth="2" strokeLinecap="round" />
          </g>
        </g>

        <g className="mascot-crate" style={{ transformOrigin: '110px 85px' }}>
          <polygon points="62,48 158,48 148,30 72,30" fill="#5e3216" stroke="#100914" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="66" y="48" width="88" height="72" fill="#6f3d1d" />
          <path d="M66 72 H154 M66 96 H154" stroke="#3b1d0b" strokeWidth="3" />
          <polygon points="66,118 154,118 146,104 74,104" fill="#894e26" stroke="#100914" strokeWidth="2.5" />
          <rect x="54" y="42" width="112" height="10" rx="3" fill="#c7854b" stroke="#100914" strokeWidth="3.5" />
          <rect x="56" y="52" width="108" height="22" rx="2" fill="#b4713b" stroke="#100914" strokeWidth="3.5" />
          <rect x="92" y="58" width="36" height="9" rx="4.5" fill="#46220e" stroke="#100914" strokeWidth="2.8" />
          <circle cx="66" cy="61" r="2.5" fill="#180e14" />
          <circle cx="154" cy="61" r="2.5" fill="#180e14" />
          <rect x="56" y="74" width="14" height="44" fill="#a76533" stroke="#100914" strokeWidth="3.5" />
          <rect x="150" y="74" width="14" height="44" fill="#a76533" stroke="#100914" strokeWidth="3.5" />
          <rect x="56" y="116" width="108" height="14" rx="2" fill="#9f5f2e" stroke="#100914" strokeWidth="3.5" />
          <circle cx="66" cy="123" r="2.5" fill="#180e14" />
          <circle cx="154" cy="123" r="2.5" fill="#180e14" />
          <path d="M75 59 H87 M133 59 H145 M78 122 H142" stroke="#532a10" strokeWidth="1.6" strokeLinecap="round" opacity="0.65" />
        </g>

        <g className="mascot-arm mascot-arm--right" style={{ transformOrigin: '160px 88px' }}>
          <path d="M160 88 Q178 96 184 114" stroke="#090611" strokeWidth="15" strokeLinecap="round" />
          <path d="M160 88 Q178 96 184 114" stroke="#261d3a" strokeWidth="9.5" strokeLinecap="round" />
          <g className="mascot-glove mascot-glove--right" style={{ transformOrigin: '184px 114px' }}>
            <ellipse cx="184" cy="113" rx="10" ry="6" transform="rotate(24 184 113)" fill="#f8f6fc" stroke="#100914" strokeWidth="3.2" />
            <path d="M196 116 C204 122, 204 135, 195 140 C188 144, 178 138, 177 128 C176 121, 184 114, 196 116 Z" fill="#f8f6fc" stroke="#100914" strokeWidth="3.2" />
            <path d="M199 135 L204 142 M194 139 L197 146 M188 139 L189 146" stroke="#100914" strokeWidth="3" strokeLinecap="round" />
            <path d="M194 122 L192 128 M189 121 L188 127 M184 122 L185 128" stroke="#100914" strokeWidth="2" strokeLinecap="round" />
          </g>
        </g>
      </g>
    </svg>
  )

  if (pose === 'footer-edge') {
    return (
      <div
        ref={hostRef}
        className="footer-boundary-rail"
        aria-hidden="true"
      >
        <div
          className={`living-mascot living-mascot--footer-edge ${className}`.trim()}
          data-mascot-pose="footer-edge"
          data-mascot-phase={phase}
        >
          {svg}
        </div>
      </div>
    )
  }

  return (
    <div
      ref={hostRef}
      className={`living-mascot living-mascot--${pose} living-mascot--${size} ${className}`.trim()}
      data-mascot-pose={pose}
      data-mascot-phase={phase}
      aria-hidden="true"
    >
      {svg}
    </div>
  )
}
