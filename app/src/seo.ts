// Single source of truth for page metadata. Used at runtime (src/components/Seo.tsx)
// and at build time (vite.config.ts prerenders one HTML file per route + sitemap.xml).
// Keep this file free of asset imports so Node can load it during the build.
import { apps } from './data/apps'
import { LEGAL_DOCS, productLegal } from './data/legal'

export const SITE = 'https://dyzack.com'

// schema.org BreadcrumbList; last item is the current page
const breadcrumbs = (items: [string, string][]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'] as [string, string], ...items].map(([name, path], i) => ({
    '@type': 'ListItem', position: i + 1, name, item: SITE + path,
  })),
})

export interface PageMeta {
  title: string
  description: string
  keywords: string
  priority: number
  jsonLd?: object
}

export const pages: Record<string, PageMeta> = {
  '/': {
    title: 'Dyzack — Eight apps. One soul. Business software, connected.',
    description:
      'One ecosystem for your people, time, documents, property, finance and communication. Eight connected apps: DxLink, DxHR, DxTime, DxFinance, DxDocs, DxProp, DxKey and DxVoice.',
    keywords: 'Dyzack, business software, business apps UK, HR software, rota software, time and attendance, accounting software, policy management software, property management software, team communication app, AI call answering, AI document organiser',
    priority: 1.0,
  },
  '/voice': {
    title: 'DxVoice — Every call answered. Every message captured. | Dyzack',
    description:
      'DxVoice answers every business call, captures every message and hands you a clear summary — so no customer or opportunity is ever missed.',
    keywords: 'DxVoice, AI receptionist, AI call answering, 24/7 call answering service, virtual receptionist UK, appointment booking by phone, call summaries, missed calls',
    priority: 0.9,
  },
  '/about': {
    title: 'About Dyzack — One ecosystem for modern business',
    description:
      'Why we built Dyzack: eight complete business apps that share one soul, so your people, time, documents, property and finance work as one.',
    keywords: 'about Dyzack, Dyzack company, connected business software, all-in-one business platform UK',
    priority: 0.7,
  },
  '/case-studies': {
    title: 'Case Studies — Dyzack',
    description: 'How organisations use Dyzack apps to save time, stay compliant and keep everything under control.',
    keywords: 'Dyzack case studies, customer stories, care sector software, compliance software results',
    priority: 0.7,
  },
  '/contact': {
    title: 'Contact Dyzack — Talk to our team',
    description: 'Get in touch with Dyzack for demos, pricing, the Dyzack Suite or support with any of our eight apps.',
    keywords: 'contact Dyzack, Dyzack demo, Dyzack pricing, Dyzack support',
    priority: 0.7,
  },
  '/security': {
    title: 'Security & Privacy — Dyzack',
    description:
      'Your data — protected, private, portable. Where your information lives, how Dyzack protects it, and the promises we make about it.',
    keywords: 'Dyzack security, data protection, UK GDPR, UK data hosting, AWS London, encryption, data processing agreement',
    priority: 0.5,
  },
  '/terms': {
    title: 'Terms of Use — Dyzack',
    description: 'The terms that govern your use of the Dyzack website and the basis on which our applications are provided.',
    keywords: 'Dyzack terms of use, Dyzack subscription terms, per user pricing, seat reassignment',
    priority: 0.3,
  },
  '/privacy': {
    title: 'Privacy Policy — Dyzack',
    description: 'What the Dyzack website collects, why, and the rights you have over your information.',
    keywords: 'Dyzack privacy policy, UK GDPR, data rights, ICO, cookies',
    priority: 0.3,
  },
}

// Plain-language search terms per product (what buyers type, not internal feature names).
const productKeywords: Record<string, string> = {
  dxlink: 'team communication app, secure workplace messaging, internal communications software, staff announcements with read receipts, Slack alternative UK',
  dxhr: 'HR software UK, HR management system, care home HR software, right to work checks, DBS tracking, staff onboarding software, supervision and appraisal software',
  dxtime: 'rota software, staff scheduling software, time and attendance system, GPS clock in app, timesheet software, lone worker app, shift planning',
  dxfinance: 'AI bookkeeping software, accounting software UK, bank reconciliation, payroll software, VAT software, cash flow forecasting, credit control',
  dxdocs: 'policy management software, AI policy generator, policies and procedures software, compliance document management, staff policy acknowledgement, CQC compliance',
  dxprop: 'property management software UK, maintenance management software, landlord software, repairs and work orders, compliance certificates tracking, contractor management',
  dxkey: 'AI document organiser, digital vault, personal admin assistant, renewal and expiry reminders, secure document storage, digital will storage, family document sharing',
  dxvoice: 'AI receptionist, AI call answering, virtual receptionist UK, 24/7 call answering, appointment booking by phone, call recording and summaries',
}

for (const a of apps) {
  // ~160 chars, cut on a word boundary — what Google shows in results
  const full = `${a.heroLine} ${a.impact}`.replace(/\s+/g, ' ')
  const description = full.length <= 160 ? full : full.slice(0, 157).replace(/\s+\S*$/, '') + '…'
  pages[`/apps/${a.id}`] = {
    title: `${a.name} — ${a.domain} | Dyzack`,
    description,
    keywords: `${a.name}, ${a.name} by Dyzack, ${productKeywords[a.id] ?? a.domain}`,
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

for (const a of apps) {
  for (const doc of LEGAL_DOCS) {
    const l = productLegal(a.id, doc)!
    pages[`/apps/${a.id}/${doc}`] = {
      title: `${l.title} | Dyzack`,
      description: l.intro,
      jsonLd: breadcrumbs([[a.name, `/apps/${a.id}`], [l.label, `/apps/${a.id}/${doc}`]]),
      keywords: `${l.title}, ${a.name} ${doc === 'terms' ? 'terms and conditions' : doc === 'privacy' ? 'privacy policy, UK GDPR' : 'data security, encryption, UK data hosting'}, Dyzack`,
      priority: 0.3,
    }
  }
}

pages['/terms'].jsonLd = breadcrumbs([['Terms of Use', '/terms']])
pages['/privacy'].jsonLd = breadcrumbs([['Privacy Policy', '/privacy']])
pages['/security'].jsonLd = breadcrumbs([['Security & Privacy', '/security']])

export const metaFor = (path: string): PageMeta => pages[path.replace(/\/+$/, '') || '/'] ?? pages['/']
