import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { createServer, defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves files, so give each route its own HTML file with its own
// title, description, share image and structured data. The app then takes over.
function routePages() {
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
  let out
  return {
    name: 'route-pages',
    apply: 'build',
    configResolved(config) { out = config.build.outDir },
    async closeBundle() {
      const server = await createServer({ configFile: false, appType: 'custom', logLevel: 'error', server: { middlewareMode: true, ws: false } })
      try {
        const { allRoutes, metaFor, schemaFor, SITE } = await server.ssrLoadModule('/src/data/meta.js')
        const shell = await readFile(join(out, 'index.html'), 'utf8')
        const page = (route) => {
          const m = metaFor(route)
          const head = [
            `<title>${esc(m.title)}</title>`,
            `<meta name="description" content="${esc(m.description)}" />`,
            m.noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${m.url}" />`,
            '<meta property="og:type" content="website" />',
            `<meta property="og:title" content="${esc(m.title)}" />`,
            `<meta property="og:description" content="${esc(m.description)}" />`,
            `<meta property="og:url" content="${m.url}" />`,
            `<meta property="og:image" content="${m.image}" />`,
            '<meta property="og:image:width" content="1200" />',
            '<meta property="og:image:height" content="630" />',
            '<meta property="og:image:alt" content="An F-22 flying past a glowing black hole" />',
            '<meta name="twitter:card" content="summary_large_image" />',
            `<script type="application/ld+json">${JSON.stringify(schemaFor(m)).replace(/</g, '\\u003c')}</script>`,
          ].join('\n  ')
          return shell.replace(/<meta name="description"[^>]*>\s*/, '').replace(/<title>.*?<\/title>/, () => head)
        }
        for (const route of allRoutes) {
          await mkdir(join(out, route), { recursive: true })
          await writeFile(join(out, route, 'index.html'), page(route))
        }
        await writeFile(join(out, '404.html'), page('/404'))
        const urls = allRoutes.map(metaFor).filter((m) => !m.noindex).map((m) => `  <url><loc>${m.url}</loc></url>`)
        await writeFile(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`)
        await writeFile(join(out, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /login\nDisallow: /mfa\n\nSitemap: ${SITE}/sitemap.xml\n`)
      } finally {
        await server.close()
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), routePages()],
  base: '/'
})
