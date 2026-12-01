import { Link, useLocation } from 'react-router'
import { apps } from '@/data/apps'

export default function Footer() {
  const { pathname } = useLocation()
  const id = pathname === '/voice' ? 'dxvoice' : pathname.match(/^\/apps\/([^/]+)/)?.[1]
  const product = apps.find((a) => a.id === id)
  return (
    <footer className="bg-black border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div className="col-span-2 md:col-span-1">
            <img src="/nav-logo.png" alt="Dyzack" className="h-7 w-auto" />
            <p className="text-white/40 text-sm mt-3 leading-relaxed">
              Eight apps. One soul.<br />Designed with intention.
            </p>
          </div>
          <div>
            <p className="text-white/80 text-xs font-semibold tracking-widest uppercase mb-4">The Applications</p>
            <div className="flex flex-col gap-2.5">
              {apps.slice(0, 4).map((a) => (
                <Link key={a.id} to={`/apps/${a.id}`} className="text-white/45 hover:text-white text-sm transition-colors">
                  {a.name} — {a.domain}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="text-white/80 text-xs font-semibold tracking-widest uppercase mb-4">&nbsp;</p>
            <div className="flex flex-col gap-2.5">
              {apps.slice(4).map((a) => (
                <Link key={a.id} to={`/apps/${a.id}`} className="text-white/45 hover:text-white text-sm transition-colors">
                  {a.name} — {a.domain}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="text-white/80 text-xs font-semibold tracking-widest uppercase mb-4">Company</p>
            <div className="flex flex-col gap-2.5">
              <Link to="/about" className="text-white/45 hover:text-white text-sm transition-colors">About Us</Link>
              <Link to="/case-studies" className="text-white/45 hover:text-white text-sm transition-colors">Case Studies</Link>
              <Link to="/contact" className="text-white/45 hover:text-white text-sm transition-colors">Contact Us</Link>
              <Link to="/terms" className="text-white/45 hover:text-white text-sm transition-colors">Terms of Use</Link>
              <Link to="/privacy" className="text-white/45 hover:text-white text-sm transition-colors">Privacy Policy</Link>
              <Link to="/security" className="text-white/45 hover:text-white text-sm transition-colors">Security & Privacy</Link>
              <Link to="/apps/dxkey" className="text-white/45 hover:text-white text-sm transition-colors">DxKey</Link>
              <Link to="/voice" className="text-white/45 hover:text-white text-sm transition-colors">DxVoice</Link>
              <Link to="/#suite" className="text-white/45 hover:text-white text-sm transition-colors">Dyzack Suite</Link>
            </div>
          </div>
        </div>
        {product && (
          <div className="mt-14 pt-8 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2">
            <p className="text-white/80 text-xs font-semibold tracking-widest uppercase">{product.name} legal</p>
            {[['privacy', 'Privacy Notice'], ['terms', 'Terms of Use'], ['security', 'Security & Privacy']].map(([doc, label]) => (
              <Link key={doc} to={`/apps/${product.id}/${doc}`} className="text-white/45 hover:text-white text-sm transition-colors">
                {product.name} {label}
              </Link>
            ))}
          </div>
        )}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">Copyright © 2026 Dyzack. All rights reserved.</p>
          <p className="text-white/30 text-xs">Simplicity is complexity, resolved.</p>
        </div>
      </div>
    </footer>
  )
}
