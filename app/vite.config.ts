import fs from "fs"
import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig, type Plugin } from "vite"
import { SITE, pages } from "./src/seo"

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// After build: write dist/<route>/index.html with that route's real <head>, so crawlers
// and link previews (which don't run JS) see correct title/description/canonical.
// Also emits sitemap.xml from the same route list.
function seoPrerender(): Plugin {
  return {
    name: 'seo-prerender',
    apply: 'build',
    closeBundle() {
      const dist = path.resolve(__dirname, 'dist')
      const base = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
      const today = new Date().toISOString().slice(0, 10)
      for (const [route, m] of Object.entries(pages)) {
        const url = SITE + route
        const t = esc(m.title), d = esc(m.description)
        const html = base
          .replace(/<title>[^<]*<\/title>/, `<title>${t}</title>`)
          .replace(/(<meta name="description"\s+content=")[^"]*/, `$1${d}`)
          .replace(/(<meta name="keywords"\s+content=")[^"]*/, `$1${esc(m.keywords)}`)
          .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
          .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
          .replace(/(<meta property="og:title" content=")[^"]*/, `$1${t}`)
          .replace(/(<meta property="og:description"\s+content=")[^"]*/, `$1${d}`)
          .replace(/(<meta name="twitter:title" content=")[^"]*/, `$1${t}`)
          .replace(/(<meta name="twitter:description"\s+content=")[^"]*/, `$1${d}`)
          .replace(/(<script type="application\/ld\+json" id="page-ld">)[^<]*/, `$1${m.jsonLd ? JSON.stringify(m.jsonLd).replace(/</g, '\\u003c') : '{}'}`)
        // /about -> about.html (nginx: try_files $uri $uri.html ...) so there's no /about/ slash redirect
        const out = path.join(dist, route === '/' ? 'index.html' : `${route}.html`)
        fs.mkdirSync(path.dirname(out), { recursive: true })
        fs.writeFileSync(out, html)
      }
      const urls = Object.entries(pages)
        .map(([r, m]) => `  <url><loc>${SITE}${r}</loc><lastmod>${today}</lastmod><priority>${m.priority.toFixed(1)}</priority></url>`)
        .join('\n')
      fs.writeFileSync(path.join(dist, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  plugins: [react(), seoPrerender()],
  server: {
    port: 3000,
  },
  build: {
    rollupOptions: {
      output: {
        // vendors in their own long-cached chunks; app deploys don't invalidate them
        manualChunks(id) {
          if (/node_modules\/(react|react-dom|react-router|scheduler)\//.test(id)) return 'react'
          if (/node_modules\/(framer-motion|motion-dom|motion-utils)\//.test(id)) return 'motion'
        },
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
