// Single source of truth for page metadata. Used at runtime (src/components/Seo.tsx)
// and at build time (vite.config.ts prerenders one HTML file per route + sitemap.xml).
// Keep this file free of asset imports so Node can load it during the build.
import { apps } from './data/apps'

export const SITE = 'https://dyzack.com'

export interface PageMeta {
  title: string
  description: string
  priority: number
  jsonLd?: object
}

export const pages: Record<string, PageMeta> = {
  '/': {
    title: 'Dyzack — Eight apps. One soul. Business software, connected.',
    description:
      'One ecosystem for your people, time, documents, property, finance and communication. Eight connected apps: DxLink, DxHR, DxTime, DxFinance, DxDocs, DxProp, DxKey and DxVoice.',
    priority: 1.0,
  },
  '/voice': {
    title: 'DxVoice — Every call answered. Every message captured. | Dyzack',
    description:
      'DxVoice answers every business call, captures every message and hands you a clear summary — so no customer or opportunity is ever missed.',
    priority: 0.9,
  },
  '/about': {
    title: 'About Dyzack — One ecosystem for modern business',
    description:
      'Why we built Dyzack: eight complete business apps that share one soul, so your people, time, documents, property and finance work as one.',
    priority: 0.7,
  },
  '/case-studies': {
    title: 'Case Studies — Dyzack',
    description: 'How organisations use Dyzack apps to save time, stay compliant and keep everything under control.',
    priority: 0.7,
  },
  '/contact': {
    title: 'Contact Dyzack — Talk to our team',
    description: 'Get in touch with Dyzack for demos, pricing, the Dyzack Suite or support with any of our eight apps.',
    priority: 0.7,
  },
  '/security': {
    title: 'Security & Privacy — Dyzack',
    description:
      'Your data — protected, private, portable. Where your information lives, how Dyzack protects it, and the promises we make about it.',
    priority: 0.5,
  },
  '/terms': {
    title: 'Terms of Use — Dyzack',
    description: 'The terms that govern your use of the Dyzack website and the basis on which our applications are provided.',
    priority: 0.3,
  },
  '/privacy': {
    title: 'Privacy Policy — Dyzack',
    description: 'What the Dyzack website collects, why, and the rights you have over your information.',
    priority: 0.3,
  },
}

for (const a of apps) {
  // ~160 chars, cut on a word boundary — what Google shows in results
  const full = `${a.heroLine} ${a.impact}`.replace(/\s+/g, ' ')
  const description = full.length <= 160 ? full : full.slice(0, 157).replace(/\s+\S*$/, '') + '…'
  pages[`/apps/${a.id}`] = {
    title: `${a.name} — ${a.domain} | Dyzack`,
    description,
    priority: 0.8,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: a.name,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web, iOS, Android',
      description,
      url: `${SITE}/apps/${a.id}`,
      publisher: { '@type': 'Organization', name: 'Dyzack', url: SITE },
    },
  }
}

export const metaFor = (path: string): PageMeta => pages[path.replace(/\/+$/, '') || '/'] ?? pages['/']
