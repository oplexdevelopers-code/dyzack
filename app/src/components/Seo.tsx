import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { SITE, metaFor } from '@/seo'

const set = (selector: string, attr: string, value: string) =>
  document.head.querySelector(selector)?.setAttribute(attr, value)

// Keeps <head> in sync on client-side navigation. The tags themselves live in
// index.html (and are pre-filled per route at build time by vite.config.ts).
export default function Seo() {
  const { pathname } = useLocation()

  useEffect(() => {
    const m = metaFor(pathname)
    const url = SITE + (pathname === '/' ? '/' : pathname.replace(/\/+$/, ''))
    document.title = m.title
    set('meta[name="description"]', 'content', m.description)
    set('meta[name="keywords"]', 'content', m.keywords)
    set('link[rel="canonical"]', 'href', url)
    set('meta[property="og:url"]', 'content', url)
    set('meta[property="og:title"]', 'content', m.title)
    set('meta[property="og:description"]', 'content', m.description)
    set('meta[name="twitter:title"]', 'content', m.title)
    set('meta[name="twitter:description"]', 'content', m.description)
    const ld = document.getElementById('page-ld')
    if (ld) ld.textContent = m.jsonLd ? JSON.stringify(m.jsonLd) : '{}'
  }, [pathname])

  return null
}
