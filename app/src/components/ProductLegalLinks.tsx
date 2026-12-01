import { Link } from 'react-router'

const DOCS = [['terms', 'Terms of Use'], ['privacy', 'Privacy Notice'], ['security', 'Security & Privacy']] as const

/** "DxHR Terms of Use · Privacy Notice · Security & Privacy" → /apps/<id>/<doc> */
export default function ProductLegalLinks({ id, name, dark = false }: { id: string; name: string; dark?: boolean }) {
  const link = dark ? 'text-white/60 hover:text-white' : 'text-[#0071e3]'
  return (
    <p className={`text-sm ${dark ? 'text-white/35' : 'text-[#6e6e73]'}`}>
      {name} legal:{' '}
      {DOCS.map(([doc, label], i) => (
        <span key={doc}>
          {i > 0 && ' · '}
          <Link to={`/apps/${id}/${doc}`} className={`${link} hover:underline font-medium`}>{label}</Link>
        </span>
      ))}
    </p>
  )
}
