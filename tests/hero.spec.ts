import { mkdir } from 'node:fs/promises'
import { expect, test } from '@playwright/test'
import type { Browser, Page } from '@playwright/test'
import sharp from 'sharp'

const evidence = 'docs/screenshots/final'
const stage = '.hero-scene'
const canvas = '.hero-canvas'

async function pinDistance(page: Page) {
  await expect(page.locator('.pin-spacer > .hero')).toHaveCount(1)
  await expect(page.locator(stage)).toHaveAttribute('data-renderer', 'webgl')
  return page.locator('.pin-spacer').evaluate((node) =>
    (node as HTMLElement).offsetHeight - (node.querySelector('.hero') as HTMLElement).offsetHeight,
  )
}

async function seek(page: Page, y: number) {
  await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y)
  await expect.poll(() => page.evaluate(() => scrollY)).toBeCloseTo(y, 0)
  await page.evaluate(() => new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))))
}

async function progressAt(page: Page, distance: number, fraction: number) {
  const pixels = Math.round(distance * fraction)
  await seek(page, pixels)
  await expect.poll(async () => Number(await page.locator(canvas).getAttribute('data-progress'))).toBeCloseTo(pixels / distance, 3)
}

const heroTop = (page: Page) => page.locator('.hero').evaluate((element) => element.getBoundingClientRect().top)
const logoWidth = (page: Page) => page.locator('.brandmark img').evaluate((element) => element.getBoundingClientRect().width)

function watchErrors(page: Page) {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()) })
  return errors
}

async function pixelChange(a: Buffer, b: Buffer) {
  const pixels = (source: Buffer) => sharp(source).resize(110, 90, { fit: 'fill' }).removeAlpha().raw().toBuffer()
  const [first, second] = await Promise.all([pixels(a), pixels(b)])
  let changed = 0
  for (let index = 0; index < first.length; index += 3) {
    if (
      Math.abs(first[index] - second[index]) +
      Math.abs(first[index + 1] - second[index + 1]) +
      Math.abs(first[index + 2] - second[index + 2]) > 46
    ) changed++
  }
  return changed / (first.length / 3)
}

async function filmSequence(browser: Browser, baseURL: string) {
  const context = await browser.newContext({
    baseURL,
    viewport: { width: 1440, height: 900 },
    recordVideo: { dir: 'test-results/final-video', size: { width: 1152, height: 720 } },
  })
  const page = await context.newPage()
  try {
    await page.goto('/')
    const distance = await pinDistance(page)
    await page.waitForTimeout(350)

    await page.evaluate(async (end) => {
      function glide(from: number, to: number, duration: number) {
        return new Promise<void>((resolve) => {
          let start: number
          function tick(timestamp: number) {
            start ??= timestamp
            const progress = Math.min(1, (timestamp - start) / duration)
            const ease = progress < .09 ? 6.15 * progress ** 2 : progress > .91 ? 1 - 6.15 * (1 - progress) ** 2 : (progress - .045) / .91
            window.scrollTo({ top: from + (to - from) * ease, behavior: 'instant' })
            if (progress < 1) requestAnimationFrame(tick)
            else resolve()
          }
          requestAnimationFrame(tick)
        })
      }

      await glide(0, end, 4400)
      await new Promise((resolve) => setTimeout(resolve, 420))
      await glide(end, 0, 3400)
    }, distance + 470)

    await expect.poll(() => logoWidth(page)).toBeCloseTo(132, 0)
    await page.waitForTimeout(350)

    // Scroll to footer to capture the boundary walk, sit, and brief wave
    await page.locator('.site-footer').scrollIntoViewIfNeeded()
    await expect(page.locator('.living-mascot--footer-edge')).toHaveAttribute('data-mascot-phase', 'settled', { timeout: 6000 })
    await page.waitForTimeout(500)
  } finally {
    const video = page.video()
    await context.close()
    await video?.saveAs(`${evidence}/cinematic-scroll.webm`)
  }
}

test('Phase 3 desktop hero pins, progresses, displays minimal captions, reverses, releases and returns after navigation', async ({ page, browser, baseURL }) => {
  test.setTimeout(95_000)
  await mkdir(evidence, { recursive: true })
  await page.setViewportSize({ width: 1440, height: 900 })
  const errors = watchErrors(page)
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  const distance = await pinDistance(page)
  expect(distance).toBeGreaterThan(1800)
  expect(distance).toBeLessThan(2400)
  expect(await page.locator(canvas).evaluate((element: HTMLCanvasElement) => !!element.getContext('webgl2'))).toBeTruthy()

  const frames = new Map<number, Buffer>()
  for (const percentage of [0, 10, 25, 40, 55, 70, 85, 100]) {
    await progressAt(page, distance, percentage / 100)
    if (percentage < 100) expect(Math.abs(await heroTop(page))).toBeLessThan(3)
    await page.screenshot({ path: `${evidence}/progress-${String(percentage).padStart(3, '0')}.jpg`, quality: 89 })
    if ([0, 25, 55, 85].includes(percentage)) frames.set(percentage, await page.locator(stage).screenshot())
  }

  await expect(page.locator('.hero-reveal')).toHaveCSS('opacity', '1')

  // Minimal caption check during emergence window
  await progressAt(page, distance, 0.45)
  await expect(page.locator('.hero-caption[data-state="active"] .hero-caption-name')).toHaveText('Lays Kobe Beef')
  await expect(page.locator('.hero-caption[data-state="active"] .hero-caption-desc')).toBeVisible()
  await progressAt(page, distance, 0.54)
  await expect(page.locator('.hero-caption[data-state="active"] .hero-caption-name')).toHaveText('Fanta Grape')
  await expect(page.locator('.hero-caption[data-state="active"] .hero-caption-desc')).toHaveCount(0)

  // Measure change in the rendered artwork
  expect(await pixelChange(frames.get(0)!, frames.get(25)!)).toBeGreaterThan(.055)
  expect(await pixelChange(frames.get(25)!, frames.get(55)!)).toBeGreaterThan(.085)
  expect(await pixelChange(frames.get(55)!, frames.get(85)!)).toBeGreaterThan(.085)

  await seek(page, distance + 160)
  await expect.poll(() => heroTop(page)).toBeLessThan(-100)
  const nextGap = await page.locator('.marquee').evaluate((marquee) =>
    marquee.getBoundingClientRect().top - document.querySelector('.hero')!.getBoundingClientRect().bottom,
  )
  expect(Math.abs(nextGap)).toBeLessThan(3)

  await progressAt(page, distance, .55)
  const reverse = await page.locator(canvas).screenshot()
  expect(await pixelChange(frames.get(55)!, reverse)).toBeLessThan(.025)
  await expect.poll(() => logoWidth(page)).toBeCloseTo(60, 0)

  await page.getByRole('link', { name: 'Explore collections' }).click()
  await expect(page).toHaveURL('/collections')
  await expect(page.locator('.pin-spacer')).toHaveCount(0)
  await expect(page.locator(canvas)).toHaveCount(0)
  await page.goBack()
  expect(await pinDistance(page)).toBe(distance)
  await expect.poll(async () => Math.abs(await page.evaluate(() => scrollY) - Math.round(distance * .55))).toBeLessThanOrEqual(2)
  await expect.poll(() => logoWidth(page)).toBeCloseTo(60, 0)
  await page.reload()
  await pinDistance(page)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.locator('.pin-spacer')).toHaveCount(0)
  await expect(page.locator(canvas)).toHaveCount(0)
  expect(errors).toEqual([])

  await filmSequence(browser, baseURL!)
})

test('footer mascot walks along top boundary, sits on edge with legs hanging, and avoids covering links', async ({ page }) => {
  await mkdir(evidence, { recursive: true })
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  await pinDistance(page)

  const mascot = page.locator('.living-mascot--footer-edge')
  await expect(mascot).toHaveAttribute('data-mascot-phase', 'waiting')
  await page.locator('.site-footer').scrollIntoViewIfNeeded()
  await expect(mascot).toHaveAttribute('data-mascot-phase', 'walking')
  const walkX1 = (await mascot.boundingBox())!.x
  await page.waitForTimeout(550)
  await page.screenshot({ path: `${evidence}/footer-walking.jpg`, quality: 88 })
  const walkX2 = (await mascot.boundingBox())!.x
  expect(walkX2).toBeGreaterThan(walkX1 + 80)
  await expect(mascot).toHaveAttribute('data-mascot-phase', /sitting|waving/, { timeout: 4000 })
  await page.screenshot({ path: `${evidence}/footer-sitting-transition.jpg`, quality: 88 })
  await expect(mascot).toHaveAttribute('data-mascot-phase', 'settled', { timeout: 6000 })

  const metrics = await page.evaluate(() => {
    const footer = document.querySelector('.site-footer')!.getBoundingClientRect()
    const mascotEl = document.querySelector('.living-mascot--footer-edge')!.getBoundingClientRect()
    const links = document.querySelector('.footer-links')!
    const firstHeading = links.querySelector('.eyebrow')!.getBoundingClientRect()
    const crateBottom = document.querySelector('.living-mascot--footer-edge .mascot-crate')!.getBoundingClientRect()
    const sittingSneaker = document.querySelector('.living-mascot--footer-edge .mascot-legs-sitting')!.getBoundingClientRect()
    return {
      footerTop: footer.top,
      footerWidth: footer.width,
      mascotCenterX: mascotEl.left + mascotEl.width / 2,
      crateBottom: crateBottom.bottom,
      sittingLegsBottom: sittingSneaker.bottom,
      firstLinkTop: firstHeading.top,
      overflow: document.documentElement.scrollWidth > innerWidth,
    }
  })

  expect(metrics.overflow).toBe(false)
  // Seated ~85-90% across desktop footer
  expect(metrics.mascotCenterX / metrics.footerWidth).toBeGreaterThan(0.83)
  expect(metrics.mascotCenterX / metrics.footerWidth).toBeLessThan(0.92)
  // Crate sits near the top boundary while hanging legs drop below boundary without touching links
  expect(metrics.sittingLegsBottom).toBeGreaterThan(metrics.footerTop)
  expect(metrics.sittingLegsBottom).toBeLessThan(metrics.firstLinkTop)

  await page.screenshot({ path: `${evidence}/footer-sitting.jpg`, quality: 89 })

  // Pausing animations renders static sitting pose and resumes immediately when re-enabled
  await page.getByRole('button', { name: 'Pause animations' }).click()
  await expect(page.locator('.living-mascot--footer-edge')).toHaveAttribute('data-mascot-phase', 'settled')
  const toggle = page.getByRole('button', { name: /Resume animations/ })
  await expect(toggle).toBeVisible()
  await toggle.click()
  await expect(page.locator('.pin-spacer > .hero')).toHaveCount(1)
  await expect(page.locator(stage)).toHaveAttribute('data-renderer', 'webgl')
  await expect(page.locator('.marquee-track')).not.toHaveCSS('animation-name', 'none')
  await page.locator('.site-footer').scrollIntoViewIfNeeded()
  await expect(page.locator('.living-mascot--footer-edge')).toHaveAttribute('data-mascot-phase', /walking|sitting|waving|settled/)
})

test('marquee animates continuously when visible and respects pause toggle and reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  await pinDistance(page)
  const marquee = page.locator('.marquee')
  await marquee.scrollIntoViewIfNeeded()
  await expect(marquee).toHaveAttribute('data-paused', 'false')
  const track = page.locator('.marquee-track')
  const t1 = await track.evaluate((el) => getComputedStyle(el).transform)
  await page.waitForTimeout(450)
  const t2 = await track.evaluate((el) => getComputedStyle(el).transform)
  expect(t2).not.toBe(t1)

  await page.getByRole('button', { name: 'Pause marquee' }).click()
  await expect(marquee).toHaveAttribute('data-paused', 'true')
  await page.getByRole('button', { name: 'Play marquee' }).click()
  await expect(marquee).toHaveAttribute('data-paused', 'false')

  await page.getByRole('button', { name: 'Pause animations' }).click()
  await expect(track).toHaveCSS('animation-name', 'none')
  await page.getByRole('button', { name: /Resume animations/ }).click()
  await expect(track).not.toHaveCSS('animation-name', 'none')
})

test('mobile scrubs independently and reduced motion restores the static frame', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  const errors = watchErrors(page)
  await page.goto('/')
  const distance = await pinDistance(page)
  expect(distance).toBeGreaterThan(400)
  expect(distance).toBeLessThan(800)
  await expect.poll(() => logoWidth(page)).toBeCloseTo(86.4, 0)
  const initial = await page.locator(stage).screenshot()
  await progressAt(page, distance, .85)
  expect(Math.abs(await heroTop(page))).toBeLessThan(3)
  expect(await pixelChange(initial, await page.locator(stage).screenshot())).toBeGreaterThan(.09)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy()
  await expect.poll(() => logoWidth(page)).toBeCloseTo(48, 0)
  await mkdir(evidence, { recursive: true })
  await page.screenshot({ path: `${evidence}/mobile-cinematic.jpg`, quality: 88 })

  await progressAt(page, distance, 0)
  await expect.poll(() => logoWidth(page)).toBeCloseTo(86.4, 0)
  expect(await pixelChange(initial, await page.locator(stage).screenshot())).toBeLessThan(.025)
  await page.getByRole('button', { name: 'Pause animations' }).click()
  await expect(page.locator('.pin-spacer')).toHaveCount(0)
  await expect(page.locator(canvas)).toHaveCount(0)
  await expect(page.locator('.marquee-track')).toHaveCSS('animation-name', 'none')
  await expect(page.locator('.hero-mascot')).toBeVisible()
  expect(errors).toEqual([])
})

test('homepage logo shrinks with native scroll without moving the navigation', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  await pinDistance(page)
  await expect.poll(() => logoWidth(page)).toBeCloseTo(132, 0)
  const initial = await page.locator('.desktop-nav').boundingBox()
  const headerHeight = (await page.locator('.site-header').boundingBox())?.height
  await seek(page, 65)
  await expect.poll(() => logoWidth(page)).toBeLessThan(115)
  expect(await logoWidth(page)).toBeGreaterThan(68)
  await seek(page, 156)
  await expect.poll(() => logoWidth(page)).toBeCloseTo(60, 0)
  expect(await page.locator('.desktop-nav').boundingBox()).toEqual(initial)
  expect((await page.locator('.site-header').boundingBox())?.height).toBe(headerHeight)
  await seek(page, 0)
  await expect.poll(() => logoWidth(page)).toBeCloseTo(132, 0)

  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Chips' }).click()
  await expect(page).toHaveURL('/collections/chips')
  await expect.poll(() => logoWidth(page)).toBeCloseTo(60, 0)
  await page.setViewportSize({ width: 390, height: 844 })
  await expect.poll(() => logoWidth(page)).toBeCloseTo(48, 0)
})

test('tablet framing survives a resize without leaving a second pinned scene', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  const desktopRange = await pinDistance(page)
  await progressAt(page, desktopRange, .38)
  await page.setViewportSize({ width: 768, height: 1024 })
  await expect.poll(() => pinDistance(page)).toBe(1280)
  await expect(page.locator(canvas)).toHaveCount(1)
  await progressAt(page, 1280, .85)
  const scrollCue = await page.locator('.hero-bottom').boundingBox()
  expect(scrollCue!.y + scrollCue!.height).toBeLessThanOrEqual(1025)
  await mkdir(evidence, { recursive: true })
  await page.screenshot({ path: `${evidence}/tablet-cinematic.jpg`, quality: 88 })
})

test('a browser without WebGL receives scroll-driven 2D fallback in normal motion and static artwork in reduced motion', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, kind: string, attributes?: unknown) {
      if (kind === 'webgl2' || kind === 'webgl') return null
      return Reflect.apply(original, this, [kind, attributes])
    } as typeof original
  })
  const errors = watchErrors(page)
  await page.goto('/')
  await expect(page.locator(stage)).toHaveAttribute('data-renderer', 'fallback')
  await expect(page.locator('.pin-spacer > .hero')).toHaveCount(1)
  await expect(page.locator(canvas)).toHaveCount(0)
  await expect(page.locator('.hero-mascot')).toBeVisible()
  await expect(page.getByRole('link', { name: 'Explore collections' })).toBeVisible()
  const before = await page.locator('.snack--chips').evaluate((el) => getComputedStyle(el).transform)
  await seek(page, 1200)
  const after = await page.locator('.snack--chips').evaluate((el) => getComputedStyle(el).transform)
  expect(after).not.toBe(before)

  await page.getByRole('button', { name: 'Pause animations' }).click()
  await expect(page.locator('.pin-spacer')).toHaveCount(0)
  expect(errors).toEqual([])
})

test('losing the graphics context restores the 2D hero fallback seamlessly', async ({ page }) => {
  await page.goto('/')
  const distance = await pinDistance(page)
  await progressAt(page, distance, .40)
  await page.locator(canvas).evaluate((element: HTMLCanvasElement) => {
    element.getContext('webgl2')?.getExtension('WEBGL_lose_context')?.loseContext()
  })
  await expect(page.locator(stage)).toHaveAttribute('data-renderer', 'fallback')
  await expect(page.locator(canvas)).toHaveCount(0)
  await expect(page.locator('.hero-mascot')).toBeVisible()
})
