import {
  CanvasTexture, CylinderGeometry, Group, InstancedMesh, Mesh, MeshPhongMaterial, Object3D, SRGBColorSpace,
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

function woodGrain() {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 128
  const context = canvas.getContext('2d')!
  const pixels = context.createImageData(canvas.width, canvas.height)

  for (let y = 0; y < canvas.height; y++) {
    for (let x = 0; x < canvas.width; x++) {
      const knotDistance = Math.hypot((x - 313) * .38, (y - 46) * 1.45)
      const bend = 10 * Math.sin(x * .014 + y * .062) + 4 * Math.sin(x * .031 - y * .118)
      const knot = Math.max(0, 19 - knotDistance * .32) * Math.sin(knotDistance * .22)
      const narrowGrain = Math.sin(y * 1.75 + bend * .20 + knot * .30)
      const banding = Math.sin(y * .51 + bend * .28 + knot * .63)
      const fibers = Math.sin(x * .17 + y * 3.17) * Math.cos(x * .037 - y * .289)
      const patina = Math.sin(x * .008 + y * .06) * 10 + Math.cos(y * .072 - x * .018) * 6
      const variation = narrowGrain * 6 + banding * 12 + fibers * 5 + patina
      const shade = Math.min(1, knotDistance / 13)
      const offset = (y * canvas.width + x) * 4
      pixels.data[offset] = 128 + variation + shade * 35
      pixels.data[offset + 1] = 75 + variation * .76 + shade * 30
      pixels.data[offset + 2] = 44 + variation * .54 + shade * 17
      pixels.data[offset + 3] = 255
    }
  }

  context.putImageData(pixels, 0, 0)
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 2
  return texture
}

export function makeCrate() {
  const group = new Group()
  const texture = woodGrain()
  const boards = [0xfacb9a, 0xe5b184, 0xffdeb3, 0xc49478].map((color) => new MeshPhongMaterial({
    map: texture, color, specular: 0x322016, shininess: 13,
  }))
  const steel = new MeshPhongMaterial({ color: 0x211c27, specular: 0x796b72, shininess: 32 })
  const cache = new Map<string, RoundedBoxGeometry>()
  const fasteners: { x: number; y: number; z: number; face: number }[] = []

  function plank(width: number, height: number, depth: number, x: number, y: number, z: number, surface: number, angle = 0) {
    const key = [width, height, depth].join('/')
    let geometry = cache.get(key)
    if (!geometry) {
      geometry = new RoundedBoxGeometry(width, height, depth, 1, .025)
      cache.set(key, geometry)
    }
    const mesh = new Mesh(geometry, boards[surface])
    mesh.position.set(x, y, z)
    mesh.rotation.y = angle
    group.add(mesh)
  }

  // Separate floor planks give the opening a visible bottom.
  for (let index = 0; index < 5; index++) {
    plank(3.56, .14, .42, 0, .12, (index - 2) * .44, (index + 1) % boards.length)
  }

  for (const face of [-1, 1]) {
    for (let row = 0; row < 4; row++) {
      const y = .38 + row * .356
      const z = 1.128 * face
      if (row === 3) {
        // Four pieces frame a through-hole in each long wall.
        for (const sign of [-1, 1]) plank(1.32, .322, .17, 1.17 * sign, y, z, 2)
        plank(1.04, .08, .17, 0, y + .12, z, 2)
        plank(1.04, .076, .17, 0, y - .122, z, 2)
      } else {
        plank(3.64, .323, .17, 0, y, z, row % boards.length)
      }
      plank(2.16, .327, .16, 1.76 * face, y, 0, (row + 1) % boards.length, Math.PI / 2)
      for (const sign of [-1, 1]) {
        fasteners.push({ x: 1.59 * sign, y, z: 1.306 * face, face })
      }
    }
  }

  for (const x of [-1.6, 1.6]) {
    for (const z of [-1.18, 1.18]) {
      plank(.18, 1.60, .22, x, .80, z, 3)
      plank(.21, 1.45, .19, x, .84, z * .80, 1)
    }
  }
  for (const x of [-1.28, 1.28]) plank(.24, .14, 2.37, x, .015, 0, 3)

  const nail = new CylinderGeometry(.032, .034, .021, 8)
  const nails = new InstancedMesh(nail, steel, fasteners.length)
  const pose = new Object3D()
  fasteners.forEach(({ x, y, z, face }, index) => {
    pose.position.set(x, y, z)
    pose.rotation.x = face * Math.PI / 2
    pose.updateMatrix()
    nails.setMatrixAt(index, pose.matrix)
  })
  group.add(nails)

  return {
    group,
    dispose() {
      cache.forEach((geometry) => geometry.dispose())
      for (const surface of boards) surface.dispose()
      texture.dispose()
      nails.dispose()
      nail.dispose()
      steel.dispose()
    },
  }
}

