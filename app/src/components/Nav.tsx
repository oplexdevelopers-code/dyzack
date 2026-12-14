import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, X } from 'lucide-react'
import { apps, families } from '@/data/apps'
import { useCurrency } from '@/components/Currency'

function CurrencyToggle({ size = 'sm' }: { size?: 'sm' | 'lg' }) {
  const { currency, setCurrency } = useCurrency()
  return (
    <div className={`flex items-center self-start rounded-full border border-white/15 overflow-hidden font-semibold ${size === 'lg' ? 'text-sm' : 'text-[11px]'}`}>
      {(['USD', 'GBP'] as const).map((c) => (
        <button
          key={c}
          onClick={() => setCurrency(c)}
          className={`${size === 'lg' ? 'px-5 py-2.5' : 'px-2.5 py-1'} transition-colors ${
            currency === c ? 'bg-white text-black' : 'text-white/60 hover:text-white'
          }`}
        >
          {c === 'USD' ? '$' : '£'}
        </button>
      ))}
    </div>
  )
}

/** Desktop "Products" dropdown: the three product families above the eight apps. */
function ProductsMenu() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        onMouseEnter={() => setOpen(true)}
        className={`flex items-center gap-1 text-xs font-medium transition-colors ${open ? 'text-white' : 'text-white/55 hover:text-white'}`}
        aria-expanded={open}
      >
        Products <ChevronDown size={12} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
            onMouseLeave={() => setOpen(false)}
            className="absolute left-1/2 -translate-x-1/2 top-full pt-4 z-50"
          >
            <div className="w-[380px] rounded-2xl border border-white/10 bg-[#161618]/95 backdrop-blur-2xl p-3 shadow-[0_24px_70px_rgba(0,0,0,0.6)]">
              {families.map((f) => (
                <Link
                  key={f.name}
                  to={f.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between gap-4 rounded-xl px-4 py-3 hover:bg-white/[0.06] transition-colors"
                >
                  <div>
                    <p className="text-white text-sm font-semibold">{f.name}</p>
                    <p className="text-white/45 text-xs mt-0.5">{f.desc}</p>
                  </div>
                </Link>
              ))}
              <div className="my-2 h-px bg-white/[0.08]" />
              <p className="px-4 pt-1 pb-2 text-white/35 text-[10px] font-semibold tracking-[0.2em] uppercase">The eight apps</p>
              <div className="grid grid-cols-2 gap-0.5">
                {apps.map((a) => (
                  <Link
                    key={a.id}
                    to={`/apps/${a.id}`}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-4 py-2 text-white/70 hover:text-white hover:bg-white/[0.06] text-[13px] font-medium transition-colors"
                  >
                    {a.name}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // close the mobile menu on navigation (state reset during render, not in an effect)
  const [prevPath, setPrevPath] = useState(pathname)
  if (pathname !== prevPath) {
    setPrevPath(pathname)
    setOpen(false)
  }

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled ? 'backdrop-blur-2xl bg-black/70 border-b border-white/10' : 'bg-transparent'
        }`}
      >
        <nav className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center"
            onClick={(e) => {
              // Already home? Glide back to the hero instead of a dead click.
              if (pathname === '/') {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }
            }}
          >
            <img src="/nav-logo.png" alt="Dyzack" className="h-8 w-auto" />
          </Link>
          <div className="hidden md:flex items-center gap-7">
            <ProductsMenu />
            <NavLink to="/case-studies" className={({ isActive }) => `text-xs font-medium transition-colors ${isActive ? 'text-white' : 'text-white/55 hover:text-white'}`}>
              Case studies
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => `text-xs font-medium transition-colors ${isActive ? 'text-white' : 'text-white/55 hover:text-white'}`}>
              About
            </NavLink>
            <CurrencyToggle />
            <Link
              to="/contact"
              className="text-xs font-semibold text-white bg-[#0A84FF] hover:bg-[#0077ED] transition-colors rounded-full px-4 py-1.5"
            >
              Start
            </Link>
          </div>
          <button
            className="md:hidden text-white/80 hover:text-white"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl pt-20 px-8 md:hidden overflow-y-auto"
          >
            <div className="flex flex-col gap-5 pb-16">
              {families.map((f, i) => (
                <motion.div
                  key={f.name}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link to={f.href} className="text-2xl font-semibold text-white hover:text-white">
                    {f.name}
                  </Link>
                  <p className="text-white/40 text-sm mt-0.5">{f.desc}</p>
                </motion.div>
              ))}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
                <p className="text-white/35 text-[11px] font-semibold tracking-[0.25em] uppercase mt-4 mb-4">The eight apps</p>
                <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                  {apps.map((a) => (
                    <Link key={a.id} to={`/apps/${a.id}`} className="text-lg font-semibold text-white/80 hover:text-white">
                      {a.name}
                    </Link>
                  ))}
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="flex flex-col gap-4 mt-4 border-t border-white/10 pt-6">
                <Link to="/case-studies" className="text-lg font-medium text-white/70 hover:text-white">Case studies</Link>
                <Link to="/about" className="text-lg font-medium text-white/70 hover:text-white">About</Link>
                <Link to="/contact" className="text-lg font-semibold text-[#0A84FF]">Start</Link>
              </motion.div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.38 }} className="flex items-center gap-3 mt-2">
                <CurrencyToggle size="lg" />
                <span className="text-white/35 text-xs">Prices in US dollars or pounds sterling</span>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
