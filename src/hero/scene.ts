import {
  ACESFilmicToneMapping, AdditiveBlending, CanvasTexture, Color, DirectionalLight, DoubleSide, HemisphereLight,
  Mesh, MeshBasicMaterial, PerspectiveCamera, PlaneGeometry, PointLight, RingGeometry, Scene, SRGBColorSpace,
  Texture, WebGLRenderer,
} from 'three'
import { media } from '../data/site'
import { heroProductImage, heroProducts } from './assets'
import type { SceneSize } from './assets'
import { cameraPose, easedWindow, packagePose } from './choreography'
import { makeCrate } from './crate'

function radialTexture(shadow = false) {
  const canvas = document.createElement('canvas')
  canvas.width = 128
  canvas.height = 128
  const context = canvas.getContext('2d')!
  const gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64)
  gradient.addColorStop(0, shadow ? '#000000ee' : '#ffffff')
  gradient.addColorStop(.38, shadow ? '#000000a8' : '#ffffff67')
  gradient.addColorStop(1, shadow ? '#00000000' : '#ffffff00')
  context.fillStyle = gradient
  context.fillRect(0, 0, canvas.width, canvas.height)
  return new CanvasTexture(canvas)
}

export async function mountCrateScene(
  stage: HTMLElement,
  size: SceneSize,
  signal: AbortSignal,
  onContextLost: () => void,
) {
  const canvas = document.createElement('canvas')
  canvas.className = 'hero-canvas'
  canvas.setAttribute('aria-hidden', 'true')
  const options: WebGLContextAttributes = {
    alpha: true,
    antialias: size === 'desktop',
    depth: true,
    stencil: false,
    powerPreference: 'low-power',
  }
  const context = canvas.getContext('webgl2', options) || canvas.getContext('webgl', options)
  if (!context) return undefined
  const renderer = new WebGLRenderer({ canvas, context, ...options })
  renderer.setClearColor(0, 0)
  renderer.outputColorSpace = SRGBColorSpace
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.18

  const scene = new Scene()
  const camera = new PerspectiveCamera(37, 1, .1, 55)
  const textures: Texture[] = []
  const images: ImageBitmap[] = []
  const planes: PlaneGeometry[] = []
  const materials: MeshBasicMaterial[] = []
  const selected = size === 'mobile' ? heroProducts.filter((product) => product.mobile) : heroProducts
  const model = makeCrate()
  const opening = new PointLight(0x36dbff, .1, 3.4, 2)
  opening.position.set(0, 1.18, .03)
  model.group.add(opening)
  scene.add(model.group)

  scene.add(new HemisphereLight(0xe6eaff, 0x564866, 1.45))
  const key = new DirectionalLight(0xffe5c8, 2.10)
  key.position.set(-4, 5, 6)
  const fill = new DirectionalLight(0xa6b7ff, .67)
  fill.position.set(5, 2, 3)
  const rim = new DirectionalLight(0x74dfff, .75)
  const cyanRim = new Color(0x74dfff)
  const violetRim = new Color(0xbcb1ff)
  rim.position.set(4, 2, -5)
  scene.add(key, fill, rim)

  function plane(width: number, height: number, parameters: ConstructorParameters<typeof MeshBasicMaterial>[0]) {
    const geometry = new PlaneGeometry(width, height)
    const material = new MeshBasicMaterial(parameters)
    planes.push(geometry)
    materials.push(material)
    return new Mesh(geometry, material)
  }

  async function textureAt(url: string) {
    const response = await fetch(url, { signal })
    if (!response.ok) throw new Error(`Hero texture could not be loaded: ${url}`)
    const blob = await response.blob()
    let bitmap: ImageBitmap
    try {
      bitmap = await createImageBitmap(blob, {
        imageOrientation: 'flipY', colorSpaceConversion: 'none', premultiplyAlpha: 'none',
      })
    } catch {
      bitmap = await createImageBitmap(blob)
    }
    if (signal.aborted) {
      bitmap.close()
      throw signal.reason
    }
    images.push(bitmap)
    const texture = new Texture(bitmap)
    texture.flipY = false
    texture.colorSpace = SRGBColorSpace
    texture.anisotropy = size === 'mobile' ? 1 : 2
    texture.needsUpdate = true
    textures.push(texture)
    return { texture, aspect: bitmap.width / bitmap.height }
  }

  const shadowTexture = radialTexture(true)
  textures.push(shadowTexture)
  const shadow = plane(5.8, 3.7, { map: shadowTexture, transparent: true, opacity: .82, depthWrite: false })
  shadow.rotation.x = -Math.PI / 2
  shadow.position.y = -.33
  scene.add(shadow)

  const innerGlow = radialTexture()
  textures.push(innerGlow)
  const glow = plane(3.1, 1.8, {
    map: innerGlow, color: 0x00cfee, opacity: 0, transparent: true, depthWrite: false, blending: AdditiveBlending, toneMapped: false,
  })
  glow.position.y = .218
  glow.rotation.x = -Math.PI / 2
  model.group.add(glow)

  const ringGeometry = new RingGeometry(2.92, 2.94, 64)
  const ringMaterial = new MeshBasicMaterial({
    color: 0x78caff, transparent: true, opacity: .26, side: DoubleSide, depthWrite: false, toneMapped: false,
  })
  const ring = new Mesh(ringGeometry, ringMaterial)
  ring.rotation.x = -Math.PI / 2
  ring.position.y = -.325
  scene.add(ring)

  let disposed = false
  let width = 0
  let height = 0
  let ratio = 0
  let frame = 0
  let visible = false
  let progress = 0
  const resize = new ResizeObserver(schedule)

  const lost = (event: Event) => {
    event.preventDefault()
    onContextLost()
  }
  canvas.addEventListener('webglcontextlost', lost)

  function dispose() {
    if (disposed) return
    disposed = true
    cancelAnimationFrame(frame)
    resize.disconnect()
    document.removeEventListener('visibilitychange', schedule)
    canvas.removeEventListener('webglcontextlost', lost)
    model.dispose()
    ringGeometry.dispose()
    ringMaterial.dispose()
    for (const geometry of planes) geometry.dispose()
    for (const material of materials) material.dispose()
    for (const texture of textures) texture.dispose()
    for (const bitmap of images) bitmap.close()
    renderer.dispose()
    renderer.forceContextLoss()
    canvas.remove()
  }

  const loaded = await Promise.allSettled([
    textureAt(`${media}/brand/logo.webp`),
    ...selected.map((product) => textureAt(heroProductImage(product, size === 'mobile'))),
  ])
  if (signal.aborted || loaded.some((asset) => asset.status === 'rejected')) {
    dispose()
    return undefined
  }

  const [brand, ...packages] = loaded.flatMap((asset) => asset.status === 'fulfilled' ? [asset.value] : [])
  const decal = plane(.81, .81 / brand.aspect, { map: brand.texture, alphaTest: .24, toneMapped: false })
  decal.position.set(0, .75, 1.222)
  model.group.add(decal)
  const products = selected.map((product, index) => {
    const asset = packages[index]
    const mesh = plane(product.height * asset.aspect, product.height, {
      map: asset.texture,
      alphaTest: .21,
      alphaToCoverage: size === 'desktop',
      side: DoubleSide,
      toneMapped: false,
    })
    scene.add(mesh)
    return { mesh, product }
  })

  function draw() {
    frame = 0
    if (disposed || !visible || document.hidden) return
    const nextWidth = stage.clientWidth
    const nextHeight = stage.clientHeight
    if (!nextWidth || !nextHeight) return

    const dpr = size === 'mobile'
      ? Math.min(devicePixelRatio, 1.2, 900 / nextWidth, 650 / nextHeight)
      : Math.min(devicePixelRatio, size === 'desktop' ? 1.55 : 1.25, 1250 / nextWidth, 870 / nextHeight)
    if (nextWidth !== width || nextHeight !== height || ratio !== dpr) {
      width = nextWidth
      height = nextHeight
      ratio = dpr
      renderer.setPixelRatio(ratio)
      renderer.setSize(width, height, false)
      camera.aspect = width / height
    }

    const view = cameraPose(progress, size)
    camera.position.set(...view.eye)
    camera.fov = view.fov
    camera.lookAt(...view.aim)
    camera.updateProjectionMatrix()
    model.group.rotation.y = view.yaw
    model.group.position.y = view.lift
    opening.intensity = view.glow * 2.7
    glow.material.opacity = view.glow * .28
    rim.intensity = .6 + view.glow * 1.25
    rim.color.copy(cyanRim).lerp(violetRim, easedWindow(progress, .35, .70))
    shadow.material.opacity = .73 - view.lift * .15
    ring.material.opacity = .22 + view.glow * .18

    for (const { mesh, product } of products) {
      const pose = packagePose(progress, product, size === 'mobile')
      mesh.visible = pose.visible
      if (!pose.visible) continue
      mesh.position.set(pose.x, pose.y, pose.z)
      mesh.scale.setScalar(pose.scale)
      mesh.quaternion.copy(camera.quaternion)
      mesh.rotateY(pose.yaw)
      mesh.rotateX(pose.pitch)
      mesh.rotateZ(pose.roll)
    }
    renderer.render(scene, camera)
    canvas.dataset.progress = progress.toFixed(4)
    stage.dataset.renderer = 'webgl'
  }

  function schedule() {
    if (!frame && visible && !disposed && !document.hidden) frame = requestAnimationFrame(draw)
  }

  stage.append(canvas)
  resize.observe(stage)
  document.addEventListener('visibilitychange', schedule)

  return {
    seek(value: number) {
      progress = value
      schedule()
    },
    setVisible(value: boolean) {
      visible = value
      schedule()
    },
    dispose,
  }
}

