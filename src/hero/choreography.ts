import type { HeroProduct, SceneSize } from './assets'

type Point = readonly [number, number, number]
type View = { at: number; eye: Point; aim: Point; yaw: number; lift: number; glow: number; fov: number }

const stops: View[] = [
  { at: 0, eye: [4.45, 3.50, 8.45], aim: [0, 1.08, 0], yaw: -.31, lift: .27, glow: 0, fov: 35 },
  { at: .15, eye: [4.12, 3.58, 8.35], aim: [0, 1.10, 0], yaw: -.27, lift: .31, glow: .08, fov: 35 },
  { at: .35, eye: [2.26, 3.77, 6.65], aim: [0, 1.17, 0], yaw: .30, lift: .19, glow: .58, fov: 36 },
  { at: .55, eye: [1.18, 4.34, 7.56], aim: [0, 1.74, 0], yaw: .29, lift: .01, glow: 1, fov: 38 },
  { at: .79, eye: [1.23, 3.12, 10.54], aim: [0, 2.09, 0], yaw: -.17, lift: -.22, glow: .63, fov: 41 },
  { at: .95, eye: [.77, 2.99, 10.63], aim: [0, 2.06, 0], yaw: -.20, lift: -.18, glow: .51, fov: 40 },
  { at: 1, eye: [.69, 3.00, 10.73], aim: [0, 1.89, 0], yaw: -.20, lift: -.17, glow: .43, fov: 40 },
]

const destinations: Record<HeroProduct['id'], { start: Point; end: Point; angle: number; yaw: number }> = {
  chips: { start: [-.86, .64, .28], end: [-2.49, 2.52, .49], angle: .28, yaw: -.20 },
  soda: { start: [-.39, .64, -.48], end: [-.85, 3.60, -.61], angle: -.13, yaw: .15 },
  chocolate: { start: [.70, .62, .22], end: [2.44, 2.46, .74], angle: -.36, yaw: .18 },
  pocky: { start: [.46, .65, -.41], end: [1.27, 3.75, -.84], angle: -.09, yaw: -.24 },
  oreo: { start: [.38, .60, .51], end: [2.57, 1.34, 1.39], angle: -.27, yaw: .17 },
  crisps: { start: [-.95, .58, -.45], end: [-2.70, 3.83, -1.30], angle: .32, yaw: -.16 },
}

export function easedWindow(value: number, start: number, end: number) {
  const fraction = Math.max(0, Math.min(1, (value - start) / (end - start)))
  return fraction * fraction * (3 - 2 * fraction)
}

/**
 * Velocity-continuous Catmull-Rom interpolation across irregular stop intervals
 * to eliminate stop-boundary pulsing during slow continuous scrubbing.
 */
function catmullChannel(t: number, p0: number, p1: number, p2: number, p3: number) {
  const t2 = t * t
  const t3 = t2 * t
  return 0.5 * (
    (2 * p1) +
    (-p0 + p2) * t +
    (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
    (-p0 + 3 * p1 - 3 * p2 + p3) * t3
  )
}

export function cameraPose(rawProgress: number, size: SceneSize) {
  const progress = Math.max(0, Math.min(1, rawProgress))
  let rightIdx = stops.findIndex((stop) => stop.at >= progress)
  if (rightIdx <= 0) rightIdx = 1
  const i1 = rightIdx - 1
  const i2 = rightIdx
  const i0 = Math.max(0, i1 - 1)
  const i3 = Math.min(stops.length - 1, i2 + 1)

  const s0 = stops[i0]
  const s1 = stops[i1]
  const s2 = stops[i2]
  const s3 = stops[i3]
  const t = s2.at > s1.at ? Math.max(0, Math.min(1, (progress - s1.at) / (s2.at - s1.at))) : 0

  const sizeOffset = size === 'mobile' ? -.52 : size === 'tablet' ? -.17 : 0
  return {
    eye: [
      catmullChannel(t, s0.eye[0], s1.eye[0], s2.eye[0], s3.eye[0]) * (size === 'mobile' ? .8 : 1),
      catmullChannel(t, s0.eye[1], s1.eye[1], s2.eye[1], s3.eye[1]) - sizeOffset * .49,
      catmullChannel(t, s0.eye[2], s1.eye[2], s2.eye[2], s3.eye[2]) + sizeOffset,
    ] as Point,
    aim: [0, catmullChannel(t, s0.aim[1], s1.aim[1], s2.aim[1], s3.aim[1]), 0] as Point,
    yaw: catmullChannel(t, s0.yaw, s1.yaw, s2.yaw, s3.yaw),
    lift: catmullChannel(t, s0.lift, s1.lift, s2.lift, s3.lift),
    glow: Math.max(0, Math.min(1, catmullChannel(t, s0.glow, s1.glow, s2.glow, s3.glow))),
    fov: catmullChannel(t, s0.fov, s1.fov, s2.fov, s3.fov) + sizeOffset * 3,
  }
}

const mix = (start: number, end: number, fraction: number) => start + (end - start) * fraction

export function packagePose(progress: number, product: HeroProduct, compact: boolean) {
  const { start, end, angle, yaw } = destinations[product.id]
  const rise = easedWindow(progress, .37 + product.delay, .60 + product.delay * .55)
  const spread = easedWindow(progress, .50 + product.delay, .82 + product.delay * .55)
  const exit = easedWindow(progress, .95, 1)
  return {
    visible: rise > .018,
    x: mix(start[0], end[0] * (compact ? .88 : 1), spread),
    y: mix(start[1], 2.38, rise) + (end[1] - 2.38) * spread + Math.sin(spread * Math.PI) * .36 + exit * .16,
    z: mix(start[2], end[2], spread) + Math.sin(spread * Math.PI) * (product.id === 'oreo' ? .90 : .40),
    scale: (.36 + rise * .50 + spread * .19) * (compact ? .93 : 1),
    roll: mix(-angle * .6, angle, spread) + Math.sin(rise * Math.PI) * .16,
    yaw: mix(yaw * -2.6, yaw, spread),
    pitch: (1 - spread) * .31,
  }
}

export function activeCaptionIndex(progress: number, size: SceneSize = 'desktop'): number {
  if (progress < 0.42 || progress >= 0.90) return -1
  if (size === 'mobile') {
    return Math.min(3, Math.max(0, Math.floor((progress - 0.42) / 0.12)))
  }
  return Math.min(5, Math.max(0, Math.floor((progress - 0.42) / 0.08)))
}
