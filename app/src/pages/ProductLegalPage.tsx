import { Navigate, useParams } from 'react-router'
import LegalPage from './LegalPage'
import { LEGAL_UPDATED, productLegal } from '@/data/legal'

export default function ProductLegalPage() {
  const { appId = '', doc = '' } = useParams()
  const page = productLegal(appId, doc)
  if (!page) return <Navigate to={`/apps/${appId}`} replace />
  return (
    <LegalPage eyebrow={`${page.app.name} · ${page.eyebrow}`} title={page.title} updated={LEGAL_UPDATED} intro={page.intro} sections={page.sections}
      crumbs={[{ label: page.app.name, to: `/apps/${page.app.id}` }]} crumbLabel={page.label} />
  )
}
