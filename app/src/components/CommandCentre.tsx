import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { DxApp, Widget } from '@/data/apps'
import { LineChart, BarChart, Ring } from '@/components/charts'
import AppIcon from '@/components/AppIcon'

function WidgetCard({ w, accent, onOpen }: { w: Widget; accent: string; onOpen: (w: Widget) => void }) {
  return (
    <button
      onClick={() => onOpen(w)}
      className="w-full text-left rounded-2xl bg-white/[0.05] border border-white/[0.07] p-4 md:p-5 flex flex-col gap-3 min-h-[160px] md:min-h-[180px] transition-all hover:bg-white/[0.08] hover:border-white/[0.14] cursor-pointer"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[12px] md:text-[13px] text-white/50 font-medium">{w.label}</p>
          {w.value && (
            <p className="text-xl md:text-2xl font-semibold text-white tracking-tight mt-0.5">{w.value}</p>
          )}
        </div>
        {w.delta && (
          <span
            className="text-[10px] md:text-[11px] font-medium px-2 py-1 rounded-full"
            style={{ background: `${accent}22`, color: accent }}
          >
            {w.delta}
          </span>
        )}
      </div>
      <div className="flex-1 flex items-end">
        {w.type === 'line' && <LineChart points={w.points} stroke={w.stroke} />}
        {w.type === 'bars' && <BarChart bars={w.bars} color={w.color} />}
        {w.type === 'ring' && (
          <div className="w-full flex justify-center py-1">
            <Ring progress={w.progress} color={w.color} label={w.value.length <= 6 ? w.value : undefined} />
          </div>
        )}
        {w.type === 'stat' && (
          <div className="w-full flex items-center justify-center py-4">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center"
              style={{ background: `${w.color}18`, boxShadow: `inset 0 0 0 1.5px ${w.color}44` }}
            >
              <div className="w-3 h-3 rounded-full animate-pulse" style={{ background: w.color }} />
            </div>
          </div>
        )}
        {w.type === 'list' && (
          <div className="w-full flex flex-col divide-y divide-white/[0.07]">
            {w.rows.map((r, i) => (
              <div key={i} className="flex items-center justify-between py-2">
                <div className="min-w-0">
                  <p className="text-[12px] md:text-[13px] text-white/90 font-medium truncate">{r.title}</p>
                  <p className="text-[10px] md:text-[11px] text-white/40 truncate">{r.sub}</p>
                </div>
                <span className="text-[11px] md:text-[12px] font-semibold ml-3 shrink-0" style={{ color: accent }}>{r.right}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </button>
  )
}

/* ---- widget detail modal ---- */
function WidgetModal({ w, app, onClose }: { w: Widget; app: DxApp; onClose: () => void }) {
  const [c1, c2] = app.colors
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[80] flex items-center justify-center p-6 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 10 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-md rounded-3xl border border-white/12 bg-[#17171a] p-7"
        style={{ boxShadow: `0 40px 100px rgba(0,0,0,0.7), 0 0 60px ${c1}22` }}
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-white/45 text-xs font-semibold tracking-[0.2em] uppercase">{app.name} · {TABS_LABEL(w)}</p>
        <h3 className="text-white text-2xl font-semibold tracking-tight mt-2">{w.label}</h3>
        {w.value && <p className="text-white/85 text-4xl font-semibold tracking-tight mt-4">{w.value}</p>}
        {w.delta && (
          <span className="inline-block mt-3 text-xs font-medium px-2.5 py-1 rounded-full" style={{ background: `${c2}22`, color: c2 }}>
            {w.delta}
          </span>
        )}
        <div className="mt-5">
          {w.type === 'line' && <LineChart points={w.points} stroke={w.stroke} />}
          {w.type === 'bars' && <BarChart bars={w.bars} color={w.color} />}
          {w.type === 'ring' && (
            <div className="flex justify-center py-2"><Ring progress={w.progress} color={w.color} label={w.value.length <= 6 ? w.value : undefined} /></div>
          )}
          {w.type === 'list' && (
            <div className="flex flex-col divide-y divide-white/[0.08]">
              {w.rows.map((r, i) => (
                <div key={i} className="flex items-center justify-between py-2.5">
                  <div className="min-w-0">
                    <p className="text-[14px] text-white/90 font-medium truncate">{r.title}</p>
                    <p className="text-[12px] text-white/40 truncate">{r.sub}</p>
                  </div>
                  <span className="text-[12.5px] font-semibold ml-3 shrink-0" style={{ color: c2 }}>{r.right}</span>
                </div>
              ))}
            </div>
          )}
        </div>
        <p className="text-white/40 text-[13px] leading-relaxed mt-5 border-t border-white/[0.08] pt-4">
          In the live {app.name} app this opens the full {w.label.toLowerCase()} workspace — every record, filter and action.
        </p>
        <button
          onClick={onClose}
          className="mt-6 w-full rounded-full py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02] active:scale-[0.98]"
          style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
        >
          Back to Command Centre
        </button>
      </motion.div>
    </motion.div>
  )
}

function TABS_LABEL(w: Widget) {
  if (w.type === 'list') return 'Activity'
  if (w.type === 'ring') return 'People'
  return 'Overview'
}

const TABS = [
  { name: 'Overview', title: 'Good morning, Amara', sub: 'everything up to date' },
  { name: 'Activity', title: 'Activity', sub: 'everything that happened, as it happened' },
  { name: 'People', title: 'People', sub: 'everyone, at a glance' },
  { name: 'Reports', title: 'Reports', sub: 'the numbers that matter' },
]

function widgetsFor(tab: number, widgets: Widget[]): Widget[] {
  if (tab === 0) return widgets
  if (tab === 1) {
    const lists = widgets.filter((w) => w.type === 'list')
    return lists.length ? lists : widgets
  }
  if (tab === 2) {
    const people = widgets.filter((w) => w.type === 'stat' || w.type === 'ring')
    return people.length ? people : widgets
  }
  const charts = widgets.filter((w) => w.type === 'line' || w.type === 'bars')
  if (charts.length) return charts
  const rings = widgets.filter((w) => w.type === 'ring')
  return rings.length ? rings : widgets
}

export default function CommandCentre({ app }: { app: DxApp }) {
  const [c1, c2] = app.colors
  const accent = app.colors[1]
  const [tab, setTab] = useState(0)
  const [query, setQuery] = useState('')
  const [openWidget, setOpenWidget] = useState<Widget | null>(null)
  const [toast, setToast] = useState<string | null>(null)

  const q = query.trim().toLowerCase()
  const base = widgetsFor(tab, app.widgets)
  const view = q
    ? base.filter(
        (w) =>
          w.label.toLowerCase().includes(q) ||
          (w.value ?? '').toLowerCase().includes(q) ||
          (w.type === 'list' && w.rows.some((r) => r.title.toLowerCase().includes(q) || r.sub.toLowerCase().includes(q))),
      )
    : base

  const fireToast = (msg: string) => {
    setToast(msg)
    window.setTimeout(() => setToast(null), 2600)
  }

  return (
    <section className="bg-black py-24 md:py-32 relative overflow-hidden">
      {/* ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 60% 45% at 50% 0%, ${app.colors[0]}26 0%, transparent 70%)`,
        }}
      />
      <div className="max-w-6xl mx-auto px-6 relative">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center text-sm font-semibold tracking-widest uppercase"
          style={{ color: accent }}
        >
          Interactive tour · Command Centre
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="text-center text-4xl md:text-6xl font-semibold text-white tracking-tight mt-4"
        >
          {app.ccTitle}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="text-center text-lg md:text-xl text-white/60 mt-4"
        >
          {app.ccSub}
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="text-center text-sm text-white/35 mt-3 mb-14"
        >
          A live walkthrough of the real {app.name} control panel.
        </motion.p>

        {/* browser-window product shot */}
        <motion.div
          initial={{ opacity: 0, y: 48, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[20px] md:rounded-[24px] border border-white/12 bg-[#141416] overflow-hidden"
          style={{ boxShadow: `0 50px 140px rgba(0,0,0,0.65), 0 24px 80px ${c1}22` }}
        >
          {/* browser chrome */}
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06] bg-white/[0.02]">
            <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
            <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
            <span className="w-3 h-3 rounded-full bg-[#28C840]" />
            <div className="ml-3 flex-1 max-w-md mx-auto">
              <div className="flex items-center justify-center gap-1.5 rounded-lg bg-white/[0.06] px-3 py-1.5">
                <svg width="9" height="11" viewBox="0 0 9 11" fill="none" className="shrink-0 opacity-50">
                  <rect x="1" y="5" width="7" height="5" rx="1.5" stroke="white" />
                  <path d="M2.5 5V3.5a2 2 0 0 1 4 0V5" stroke="white" />
                </svg>
                <span className="text-[11px] md:text-xs text-white/45 font-medium truncate">
                  app.dyzack.com/{app.id}
                </span>
              </div>
            </div>
            <span className="hidden sm:flex items-center gap-1.5 text-[11px] text-white/40 shrink-0">
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: accent }} />
              Live
            </span>
          </div>

          <div className="flex">
            {/* app sidebar — live navigation */}
            <div className="hidden md:flex flex-col items-center gap-4 w-16 shrink-0 py-5 border-r border-white/[0.06] bg-white/[0.015]">
              <AppIcon icon={app.icon} colors={app.colors} size={34} />
              <div className="w-8 h-px bg-white/10 my-1" />
              {TABS.map((t, i) => (
                <button
                  key={t.name}
                  onClick={() => setTab(i)}
                  aria-label={t.name}
                  aria-pressed={tab === i}
                  className="w-14 rounded-xl flex flex-col items-center gap-1 py-1.5 transition-all hover:bg-white/[0.08] cursor-pointer"
                  style={tab === i ? { background: `${c1}26`, boxShadow: `inset 0 0 0 1px ${c1}44` } : undefined}
                  title={t.name}
                >
                  <div
                    className="rounded-md transition-colors"
                    style={{
                      width: 14,
                      height: 14,
                      background: tab === i ? c2 : 'rgba(255,255,255,0.16)',
                    }}
                  />
                  <span
                    className="text-[8px] font-medium tracking-wide leading-none transition-colors"
                    style={{ color: tab === i ? c2 : 'rgba(255,255,255,0.35)' }}
                  >
                    {t.name}
                  </span>
                </button>
              ))}
              <div className="mt-auto w-7 h-7 rounded-full bg-white/10" />
            </div>

            {/* main pane */}
            <div className="flex-1 p-4 md:p-6 min-w-0">
              {/* window title bar */}
              <div className="flex items-center justify-between mb-4">
                <div>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={tab}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25 }}
                    >
                      <p className="text-white text-base md:text-lg font-semibold tracking-tight">{TABS[tab].title}</p>
                      <p className="text-white/40 text-[11px] md:text-xs mt-0.5">
                        {app.name} Command Centre · {TABS[tab].sub}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
                <div className="hidden sm:flex items-center gap-2">
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search…"
                    className="rounded-lg bg-white/[0.06] px-3 py-1.5 text-[11px] text-white placeholder:text-white/40 outline-none focus:bg-white/[0.09] focus:ring-1 w-32 focus:w-44 transition-all"
                    style={{ ['--tw-ring-color' as never]: `${c1}66` }}
                  />
                  <button
                    onClick={() => fireToast(`In the live app, + New opens the quick-create sheet for ${app.name}.`)}
                    className="rounded-lg px-3 py-1.5 text-[11px] font-semibold text-white transition-transform hover:scale-105 active:scale-95"
                    style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
                  >
                    + New
                  </button>
                </div>
              </div>

              {/* mobile tab bar (sidebar is hidden on small screens) */}
              <div className="flex md:hidden gap-1.5 mb-4 overflow-x-auto">
                {TABS.map((t, i) => (
                  <button
                    key={t.name}
                    onClick={() => setTab(i)}
                    className="rounded-full px-3.5 py-1.5 text-[12px] font-medium whitespace-nowrap transition-colors"
                    style={
                      tab === i
                        ? { background: `${c1}2e`, color: c2, boxShadow: `inset 0 0 0 1px ${c1}55` }
                        : { background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.5)' }
                    }
                  >
                    {t.name}
                  </button>
                ))}
              </div>

              {/* widgets — swap with the active tab */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className={
                    tab === 0
                      ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3'
                      : view.length === 1
                        ? 'grid grid-cols-1 gap-3 max-w-2xl'
                        : 'grid grid-cols-1 sm:grid-cols-2 gap-3'
                  }
                >
                  {view.length === 0 && (
                    <p className="col-span-full text-white/35 text-sm py-10 text-center">
                      Nothing matches “{query}” — try a name, invoice or task.
                    </p>
                  )}
                  {view.map((w, i) => (
                    <motion.div
                      key={`${tab}-${i}`}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: i * 0.06 }}
                    >
                      <WidgetCard w={w} accent={accent} onOpen={setOpenWidget} />
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        <p className="text-center text-white/40 text-sm mt-8">
          {app.id === 'dxkey'
            ? 'Life, family and business — one intelligent assistant. Every product speaks the same language — yours.'
            : 'One command centre per app. All eight speak the same language — yours.'}
        </p>
        <p className="text-center text-white/25 text-xs mt-3 tracking-wide">
          Go on — click around. It’s live.
        </p>
      </div>

      {/* widget detail */}
      <AnimatePresence>
        {openWidget && <WidgetModal w={openWidget} app={app} onClose={() => setOpenWidget(null)} />}
      </AnimatePresence>

      {/* action toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[90] rounded-full border border-white/15 bg-[#1c1c1f] px-5 py-3 text-[13px] text-white/85 shadow-2xl"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
