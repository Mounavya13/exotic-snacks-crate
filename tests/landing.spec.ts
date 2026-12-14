import { mkdir } from 'node:fs/promises'
import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import source from '../src/data/catalog.json' with { type: 'json' }

const layouts = [
  [2560, 1440], [1920, 1080], [1440, 900], [1280, 800], [1024, 768],
  [768, 1024], [430, 932], [390, 844], [360, 800],
]
const screenshots: Record<number, string> = { 1440: 'desktop', 768: 'tablet', 390: 'mobile' }

for (const [width, height] of layouts) {
  test(`layout at ${width} × ${height}`, async ({ page }) => {
    const errors: string[] = []
    const failed: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (line) => { if (line.type() === 'error') errors.push(line.text()) })
    page.on('requestfailed', (request) => {
      if (request.failure()?.errorText !== 'net::ERR_ABORTED') failed.push(request.url())
    })
    page.on('response', (response) => { if (response.status() >= 400) failed.push(response.url()) })
    await page.setViewportSize({ width, height })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    await expect(page.getByRole('heading', { name: 'The world. In a crate.' })).toBeVisible()
    await expect(page.locator('.pin-spacer')).toHaveCount(0)
    await expect(page.getByRole('heading', { name: /Locations/ })).toHaveCount(0)
    await expect(page.locator('.product-card')).toHaveCount(8)
    const widths = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, viewport: innerWidth }))
    expect(widths.scroll).toBeLessThanOrEqual(widths.viewport)
    const broken = await page.evaluate(async () => {
      const images = [...document.images]
      images.forEach((img) => { img.loading = 'eager' })
      await Promise.allSettled(images.map((img) => img.decode()))
      return images.filter((img) => !img.naturalWidth).map((img) => img.currentSrc || img.src)
    })
    expect(broken).toEqual([])
    expect(failed).toEqual([])
    expect(errors).toEqual([])
    if (screenshots[width]) {
      await mkdir('docs/screenshots/final', { recursive: true })
      await page.screenshot({ path: `docs/screenshots/final/${screenshots[width]}.jpg`, quality: 86, fullPage: true })
    }
    await page.goto('/collections/drinks')
    await expect(page.getByRole('heading', { name: 'Drinks.', exact: true })).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy()
  })
}

for (const category of source.categories) {
  test(`collection ${category.id} loads directly and filters the catalog`, async ({ page }) => {
    await page.goto(`/collections/${category.id}`)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(category.name + '.')
    const products = source.products.filter((product) => product.category === category.id)
    await expect(page.getByRole('status').last()).toHaveText(`${products.length} ${products.length === 1 ? 'product' : 'products'}`)
    expect(await page.locator('.product-card').count()).toBe(Math.min(products.length, 16))
    await page.getByLabel('Sort by').selectOption('price-asc')
    const least = [...products].sort((a, b) => (a.sale ?? a.price) - (b.sale ?? b.price))[0]
    await expect(page.locator('.product-card a').first()).toHaveAttribute('href', `/products/${least.slug}`)
    await page.getByLabel('Filter products').fill('No snack can match this string')
    await expect(page.getByRole('status').last()).toHaveText('0 products')
    await page.reload()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(category.name + '.')
  })
}

for (let batch = 0; batch < 6; batch++) {
  test(`source product records ${batch * 20 + 1}–${Math.min((batch + 1) * 20, source.products.length)} render internally`, async ({ page }) => {
    test.setTimeout(90_000)
    const errors: string[] = []
    page.on('pageerror', (err) => errors.push(err.message))
    for (const product of source.products.slice(batch * 20, (batch + 1) * 20)) {
      const response = await page.goto('/products/' + product.slug, { waitUntil: 'domcontentloaded' })
      expect(response?.status()).toBe(200)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(product.name)
      await expect(page.locator('.product-detail .product-price')).toContainText(`$${(product.sale ?? product.price).toFixed(2)}`)
      await expect(page.locator('.product-plate img')).toHaveAttribute('alt', product.name)
      await expect.poll(() => page.locator('.product-plate img').evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0)
      if (product.description) await expect(page.locator('.detail-description')).toHaveText(product.description)
    }
    expect(errors).toEqual([])
  })
}

test('shopping, search and cart stay internal through history and a refresh', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Search products' }).click()
  const search = page.getByRole('dialog')
  await expect(search.getByRole('searchbox')).toBeFocused()
  await search.getByRole('searchbox').fill('coca cola')
  await expect(search.getByRole('link', { name: 'Coke Strawberry' })).toBeVisible()
  await search.getByRole('searchbox').fill('meaningless qzxx')
  await expect(search.getByText(/No products match/)).toBeVisible()
  await search.getByRole('searchbox').fill('lays kobe')
  await search.getByRole('searchbox').press('Enter')
  await expect(page).toHaveURL(/\/search\?q=lays(?:\+|%20)kobe$/)
  await page.reload()
  await expect(page.getByRole('searchbox', { name: 'Search catalog' })).toHaveValue('lays kobe')
  await page.getByRole('link', { name: /Lays Kobe Beef/ }).click()
  await expect(page).toHaveURL('/products/lays-kobe-beef')
  await page.getByRole('button', { name: /Increase quantity for Lays/ }).click()
  await page.getByRole('button', { name: 'Add to cart' }).click()
  await expect(page.getByRole('link', { name: 'Shopping cart, 2 items' })).toBeVisible()
  await page.getByRole('link', { name: 'View cart' }).click()
  await expect(page).toHaveURL('/cart')
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Lays Kobe Beef' })).toBeVisible()
  await page.getByRole('button', { name: /Decrease quantity for Lays/ }).click()
  await expect(page.getByRole('link', { name: 'Shopping cart, 1 item' })).toBeVisible()
  await page.getByRole('link', { name: 'Review checkout' }).click()
  await expect(page).toHaveURL('/checkout')
  await expect(page.getByText(/Online checkout is currently unavailable/)).toBeVisible()
  await expect(page.getByText(/Estimated subtotal/)).toBeVisible()
  await page.goBack()
  await expect(page.getByRole('heading', { name: 'Shopping cart.' })).toBeVisible()
  await page.goForward()
  await expect(page.getByRole('heading', { name: 'Checkout.' })).toBeVisible()
  await page.getByRole('link', { name: 'Back to cart' }).click()
  await page.getByRole('button', { name: 'Remove Lays Kobe Beef' }).click()
  await expect(page.getByRole('heading', { name: 'Your cart is empty.' })).toBeVisible()
  await expect(page.locator('.living-mascot--empty')).toBeVisible()
  await expect(page.getByRole('link', { name: 'Explore collections' })).toBeVisible()
})

test('empty search and 404 return home recovery work cleanly', async ({ page }) => {
  await page.goto('/search?q=nonexistent_snack_xyz')
  await expect(page.getByText(/No products match/)).toBeVisible()
  await expect(page.locator('.living-mascot--empty')).toBeVisible()
  await expect(page.getByRole('link', { name: 'Explore collections' })).toBeVisible()

  await page.goto('/does-not-exist')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page not found.')
  await expect(page.locator('.living-mascot--lost')).toBeVisible()
  await page.getByRole('link', { name: 'Return home' }).click()
  await expect(page).toHaveURL('/')
})

test('information routes, verified location, account, and missing pages', async ({ page, request }) => {
  await page.goto('/')
  await page.getByRole('contentinfo').getByRole('link', { name: 'Locations', exact: true }).click()
  await expect(page).toHaveURL('/locations')
  await expect(page.getByRole('heading', { name: 'Riverchase Galleria' })).toBeVisible()
  await expect(page.getByText('2000 Galleria Cir, Hoover, AL 35244')).toBeVisible()
  await expect(page.getByText('Trumbull Mall')).toHaveCount(0)
  await expect(page.getByRole('link', { name: 'Get directions' })).toHaveAttribute('href', /^https:\/\/www\.google\.com\/maps/)
  for (const [route, label] of [
    ['/about', 'About Us'], ['/contact', 'Contact Information'], ['/careers', 'Careers.'],
    ['/privacy-policy', 'Privacy Policy'], ['/shipping-policy', 'Shipping Policy'],
    ['/refund-policy', 'Refund Policy'], ['/terms-of-service', 'Terms of Service'],
    ['/account', 'Account.'], ['/sign-in', 'Sign in.'], ['/sign-up', 'Create an account.'],
    ['/profile', 'Profile.'], ['/orders', 'Order history.'],
  ]) {
    await page.goto(route)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(label)
  }
  await page.goto('/privacy-policy')
  await expect(page.getByRole('heading', { name: 'Sharing your information' })).toBeVisible()
  await page.goto('/collections/chips/products/lays-kobe-beef')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Lays Kobe Beef')
  for (const path of ['/products/bad-handle', '/collections/bad-handle', '/collections/oreo/products/lays-kobe-beef']) {
    await page.goto(path)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page not found.')
  }
  expect((await request.get('/404.html')).ok()).toBeTruthy()
  const sitemap = await (await request.get('/sitemap.xml')).text()
  for (const product of source.products) expect(sitemap).toContain('/products/' + product.slug + '</loc>')
})

test('there are no navigational links to the original storefront', async ({ page }) => {
  const upstream: string[] = []
  page.on('request', (request) => {
    if (request.isNavigationRequest() && /https?:\/\/(www\.)?exoticsnackscrate\.com\//.test(request.url())) upstream.push(request.url())
  })
  for (const path of ['/', '/collections/drinks', '/products/extreme-sour', '/account', '/cart', '/checkout', '/locations', '/contact', '/privacy-policy', '/search']) {
    await page.goto(path)
    expect(await page.locator('a[href],form[action]').evaluateAll((nodes) =>
      nodes.map((node) => node.getAttribute('href') || node.getAttribute('action')).filter((href) =>
        href && /^(?:https?:)?\/\/(?:www\.)?exoticsnackscrate\.com(?:\/|$)/i.test(href),
      ),
    )).toEqual([])
  }
  expect(upstream).toEqual([])
})

test('mobile menu works with keyboard and keeps all seven category routes internal', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  const toggle = page.getByRole('button', { name: 'Open menu' })
  await toggle.focus()
  await page.keyboard.press('Enter')
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await expect(page.getByRole('button', { name: 'Close menu' })).toBeFocused()
  for (const category of source.categories) await expect(dialog.getByRole('link', { name: category.name, exact: true })).toHaveAttribute('href', '/collections/' + category.id)
  await page.keyboard.press('Escape')
  await expect(toggle).toBeFocused()
  await toggle.click()
  await dialog.getByRole('link', { name: 'Pocky' }).click()
  await expect(dialog).toBeHidden()
  await expect(page).toHaveURL('/collections/pocky')
})

test('automated accessibility checks on the landing page and mobile menus', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']
  expect((await new AxeBuilder({ page }).withTags(tags).analyze()).violations).toEqual([])
  await page.getByRole('button', { name: 'Open menu' }).click()
  expect((await new AxeBuilder({ page }).withTags(tags).analyze()).violations).toEqual([])
  await page.keyboard.press('Escape')
  await page.getByRole('button', { name: 'Search products' }).click()
  expect((await new AxeBuilder({ page }).withTags(tags).analyze()).violations).toEqual([])
})

test('featured products reveal contents on focus and restore the original layout', async ({ page }) => {
  await page.goto('/')
  await page.locator('#collections').scrollIntoViewIfNeeded()

  for (const collection of ['Chips', 'Drinks', 'Kit Kat', 'Oreo', 'Pickle Kits', 'Pocky', 'Pringles']) {
    await page.getByRole('button', { name: collection, exact: true }).click()
    const products = page.locator('#collection-preview .feature-product')
    await expect(products.first()).toBeVisible()
    const count = await products.count()
    expect(count).toBeGreaterThan(0)
    for (let index = 0; index < count; index += 1) {
      const product = products.nth(index)
      await product.focus()
      await expect(product).toHaveClass(/is-active/)
      const overlay = product.locator(collection === 'Chips' ? '.chips-bag-open' : '.product-opened')
      await expect(overlay).toHaveCSS('opacity', '1')
      expect(await overlay.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true)
      if (!['Chips', 'Oreo', 'Pickle Kits'].includes(collection)) await expect(product.locator('picture')).toHaveCSS('opacity', '1')
      if (['Oreo', 'Pickle Kits'].includes(collection)) await expect(product.locator('picture')).toHaveCSS('opacity', '0')
    }
  }

  await page.getByRole('button', { name: 'Pringles', exact: true }).click()
  const products = page.locator('#collection-preview .feature-product')
  await expect(products).toHaveCount(3)
  await expect(page.locator('.feature-product-video')).toHaveCount(0)

  await products.first().hover()
  await expect(products.first()).toHaveClass(/is-active/)
  await expect(products.nth(1)).toHaveClass(/is-shifted-right/)
  await expect(products.nth(2)).toHaveClass(/is-shifted-right/)
  await expect(products.first().locator('.feature-product-video')).toHaveCount(1)

  await page.locator('#collection-preview .feature-copy').hover()
  await expect(products.first()).not.toHaveClass(/is-active/)
  await expect(products.nth(1)).not.toHaveClass(/is-shifted-right/)
  await expect(page.locator('.feature-product-video')).toHaveCount(0)
})

test('drink openings and splashes stay inside the stage after resizing', async ({ page }) => {
  await page.goto('/')
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 1000 })
    await page.locator('#collections').scrollIntoViewIfNeeded()
    await page.getByRole('button', { name: 'Drinks', exact: true }).click()
    const drinks = page.locator('.feature-art--drinks .feature-product')
    for (let index = 0; index < 3; index += 1) {
      const drink = drinks.nth(index)
      await drink.focus()
      await expect(drink.locator('.product-opened')).toHaveCSS('opacity', '1')
      await expect.poll(() => drink.evaluate((element) => {
        const stage = element.closest('.collection-feature')!.getBoundingClientRect()
        const image = element.querySelector('.product-opened') as HTMLImageElement
        const splash = image.getBoundingClientRect()
        return image.complete && image.naturalWidth > 0 && splash.left >= stage.left && splash.right <= stage.right && splash.top >= stage.top && splash.bottom <= stage.bottom
      })).toBe(true)
    }
    await page.locator('#collection-preview .feature-copy a').focus()
    await expect(page.locator('.feature-product.is-active')).toHaveCount(0)
    await expect(drinks.first().locator('.product-opened')).toHaveCSS('opacity', '0')
  }
})

