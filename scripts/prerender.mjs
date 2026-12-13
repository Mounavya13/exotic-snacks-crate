import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { createServer } from 'vite'

const server = await createServer({
  configFile: 'vite.config.ts',
  server: { middlewareMode: true, ws: false },
  appType: 'custom',
})
const root = resolve('dist')
const origin = 'https://exoticsnackscrate.com'
const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')

try {
  const { default: App } = await server.ssrLoadModule('/src/App.tsx')
  const { resolvePage, loadPage, appPaths, publicPaths } = await server.ssrLoadModule('/src/routes.ts')
  const { products } = await server.ssrLoadModule('/src/data/catalog.ts')
  const template = await readFile(join(root, 'index.html'), 'utf8')
  if (!template.includes('<div id="root"></div>')) throw new Error('Production root unavailable.')

  async function render(pathname, file, canonicalPath = pathname, indexed = true) {
    const { id, title } = resolvePage(pathname)
    const InitialPage = await loadPage(id)
    const content = renderToString(createElement(StaticRouter, { location: pathname }, createElement(App, { initialId: id, InitialPage })))
    const document = template
      .replace(/<title>.*?<\/title>/, () => `<title>${escape(title)} | Exotic Snacks Crate</title>`)
      .replace(/<link rel="canonical"[^>]*>/, () => indexed
        ? `<link rel="canonical" href="${origin}${canonicalPath}">`
        : '<meta name="robots" content="noindex">')
      .replace(/<meta property="og:url"[^>]*>/, () => `<meta property="og:url" content="${origin}${canonicalPath}">`)
      .replace('<div id="root"></div>', () => `<div id="root" data-path="${escape(pathname)}">${content}</div>`)
    await mkdir(dirname(file), { recursive: true })
    await writeFile(file, document)
  }

  for (const path of appPaths) await render(path, join(root, path.slice(1), 'index.html'), path, publicPaths.includes(path))
  for (const product of products) {
    for (const collection of [product.category, 'all']) {
      const alias = `/collections/${collection}/products/${product.slug}`
      await render(alias, join(root, alias.slice(1), 'index.html'), `/products/${product.slug}`)
    }
  }
  await render('/404', join(root, '404.html'), '/404', false)
  const urls = publicPaths.map((path) => `  <url><loc>${origin}${path}</loc></url>`).join('\n')
  await writeFile(join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
  await writeFile(join(root, '_headers'), '/rebuild-assets/*\n  Cache-Control: public, max-age=31536000, immutable\n/rebuild-media/*\n  Cache-Control: public, max-age=86400\n')
  console.log(`Pre-rendered ${appPaths.length} routes, ${products.length * 2} product aliases, and a 404 fallback.`)
} finally {
  await server.close()
}

