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

const mix = (start: number, end: number, fraction: number) => start + (end - start) * fraction

export function cameraPose(progress: number, size: SceneSize) {
  const index = stops.findIndex((stop) => stop.at >= progress)
  const right = stops[Math.max(1, index)]
  const left = stops[Math.max(0, index - 1)]
  const weight = easedWindow(progress, left.at, right.at)
  const sizeOffset = size === 'mobile' ? -.52 : size === 'tablet' ? -.17 : 0
  return {
    eye: [
      mix(left.eye[0], right.eye[0], weight) * (size === 'mobile' ? .8 : 1),
      mix(left.eye[1], right.eye[1], weight) - sizeOffset * .49,
      mix(left.eye[2], right.eye[2], weight) + sizeOffset,
    ] as Point,
    aim: [0, mix(left.aim[1], right.aim[1], weight), 0] as Point,
    yaw: mix(left.yaw, right.yaw, weight),
    lift: mix(left.lift, right.lift, weight),
    glow: mix(left.glow, right.glow, weight),
    fov: mix(left.fov, right.fov, weight) + sizeOffset * 3,
  }
}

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

