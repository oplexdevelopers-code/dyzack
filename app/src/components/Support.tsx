import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Sparkles, Send, ChevronRight, MessageCircle, Camera,
  ScreenShare, MonitorSmartphone, ArrowUpRight,
} from 'lucide-react'
import type { DxApp, SupportQA } from '@/data/apps'
import Reveal from '@/components/Reveal'

/* ------------------------------------------------------------------ */
/* AI Assistant                                                        */
/* ------------------------------------------------------------------ */

type Msg =
  | { kind: 'q'; text: string }
  | { kind: 'a'; qa: SupportQA }
  | { kind: 'fallback'; text: string }

function matchQuestion(input: string, all: SupportQA[]): SupportQA | null {
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9 ]/g, '')
  const words = norm(input).split(' ').filter((w) => w.length > 2)
  let best: SupportQA | null = null
  let bestScore = 0
  for (const qa of all) {
    const qw = norm(qa.q)
    const score = words.filter((w) => qw.includes(w)).length
    if (score > bestScore) {
      bestScore = score
      best = qa
    }
  }
  return bestScore >= 2 ? best : null
}

function Assistant({ app }: { app: DxAppT }) {
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      kind: 'fallback',
      text: `Hi — I'm Marvin. New to ${app.name}? I'll show you around — the app and the control panel. Ask me anything, or try one of these:`,
    },
  ])
  const [input, setInput] = useState('')
  const [thinking, setThinking] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [msgs, thinking])

  const ask = (text: string) => {
    const t = text.trim()
    if (!t || thinking) return
    setInput('')
    setMsgs((m) => [...m, { kind: 'q', text: t }])
    setThinking(true)
    const hit = matchQuestion(t, app.support)
    window.setTimeout(() => {
      setMsgs((m) => [
        ...m,
        hit
          ? { kind: 'a', qa: hit }
          : {
              kind: 'fallback',
              text: `I don't have a walkthrough for that yet — but I can guide you through anything in ${app.name} or the control panel. Try one of the suggested questions below, or reach a specialist via Contact Support.`,
            },
      ])
      setThinking(false)
    }, 700)
  }

  return (
    <div className="rounded-[28px] border border-white/10 bg-white/[0.04] overflow-hidden flex flex-col h-full">
      {/* header */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-white/10">
        <div className="relative">
          <img src="/icons/marvin.png" alt="Marvin" className="w-10 h-10" />
          <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#30d158] ring-2 ring-black" />
        </div>
        <div className="flex-1">
          <p className="text-white font-semibold text-[15px] flex items-center gap-1.5">
            Marvin — {app.name} Guide <Sparkles size={14} style={{ color: app.colors[1] }} />
          </p>
          <p className="text-white/40 text-xs">I’ll show you around, step by step</p>
        </div>
      </div>

      {/* conversation */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-5 space-y-4 min-h-[320px] max-h-[420px]">
        {msgs.map((m, i) => {
          if (m.kind === 'q') {
            return (
              <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex justify-end">
                <div
                  className="max-w-[85%] rounded-2xl rounded-br-md px-4 py-2.5 text-[14px] text-white font-medium"
                  style={{ background: `linear-gradient(135deg, ${app.colors[0]}, ${app.colors[1]})` }}
                >
                  {m.text}
                </div>
              </motion.div>
            )
          }
          if (m.kind === 'fallback') {
            return (
              <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex justify-start">
                <div className="max-w-[85%] rounded-2xl rounded-bl-md px-4 py-3 text-[14px] text-white/80 leading-relaxed bg-white/[0.07] border border-white/10">
                  {m.text}
                </div>
              </motion.div>
            )
          }
          return (
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex justify-start">
              <div className="max-w-[92%] rounded-2xl rounded-bl-md px-4 py-3.5 bg-white/[0.07] border border-white/10">
                <p className="text-white font-semibold text-[14px] mb-2.5">Here's how:</p>
                <ol className="space-y-2">
                  {m.qa.steps.map((s, si) => (
                    <li key={si} className="flex gap-2.5 text-[13.5px] text-white/75 leading-relaxed">
                      <span
                        className="shrink-0 w-5 h-5 rounded-full text-[11px] font-bold flex items-center justify-center mt-0.5"
                        style={{ background: `${app.colors[0]}33`, color: app.colors[0] }}
                      >
                        {si + 1}
                      </span>
                      {s}
                    </li>
                  ))}
                </ol>
                <div
                  className="mt-3.5 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-semibold border"
                  style={{ color: app.colors[0], borderColor: `${app.colors[0]}55`, background: `${app.colors[0]}14` }}
                >
                  <ArrowUpRight size={13} /> Go to {m.qa.goto}
                </div>
              </div>
            </motion.div>
          )
        })}
        {thinking && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
            <div className="rounded-2xl rounded-bl-md px-4 py-3 bg-white/[0.07] border border-white/10 flex gap-1.5">
              {[0, 1, 2].map((d) => (
                <motion.span
                  key={d}
                  className="w-1.5 h-1.5 rounded-full bg-white/50"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1, repeat: Infinity, delay: d * 0.2 }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* suggested questions */}
      <div className="px-5 pb-3 flex flex-wrap gap-2">
        {app.support.map((qa) => (
          <button
            key={qa.q}
            onClick={() => ask(qa.q)}
            className="rounded-full border border-white/15 bg-white/[0.05] hover:bg-white/[0.12] transition-colors px-3.5 py-1.5 text-[12.5px] text-white/70 hover:text-white"
          >
            {qa.q}
          </button>
        ))}
      </div>

      {/* input */}
      <form
        className="px-5 pb-5"
        onSubmit={(e) => {
          e.preventDefault()
          ask(input)
        }}
      >
        <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] pl-4 pr-1.5 py-1.5 focus-within:border-white/30 transition-colors">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Ask about ${app.name}…`}
            className="flex-1 bg-transparent outline-none text-[14px] text-white placeholder:text-white/35"
          />
          <button
            type="submit"
            aria-label="Ask"
            className="w-8 h-8 rounded-full flex items-center justify-center text-white transition-transform hover:scale-105 active:scale-95"
            style={{ background: `linear-gradient(135deg, ${app.colors[0]}, ${app.colors[1]})` }}
          >
            <Send size={14} />
          </button>
        </div>
      </form>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Contact Support                                                     */
/* ------------------------------------------------------------------ */

const CONTACT_OPTIONS = [
  {
    icon: MessageCircle,
    title: 'Live chat',
    sub: 'Talk to a specialist now — average first reply under two minutes.',
    detail: 'In the live apps this opens a chat with your support team. Before launch, email us and we reply within one working day.',
  },
  {
    icon: Camera,
    title: 'Send a screenshot',
    sub: 'Show us exactly what you see. Attach images straight into the chat.',
    detail: 'In the live apps you can attach screenshots straight into support chat. Before launch, attach them to an email instead.',
  },
  {
    icon: ScreenShare,
    title: 'Send a screen recording',
    sub: 'Record the issue as it happens — the fastest route to a fix.',
    detail: 'In the live apps you can send a screen recording with one tap. Before launch, email us a recording and we will take it from there.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Arrange a remote session',
    sub: 'With your permission, we share your screen and solve it together.',
    detail: 'In the live apps a specialist can join your screen with your permission. Before launch, email us to arrange a time.',
  },
]

function ContactSupport({ app }: { app: DxAppT }) {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState<number | null>(null)
  return (
    <div className="rounded-[28px] border border-white/10 bg-white/[0.04] overflow-hidden flex flex-col h-full">
      <div className="p-8 md:p-10 flex-1 flex flex-col">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
          style={{ background: `${app.colors[0]}22`, boxShadow: `inset 0 0 0 1.5px ${app.colors[0]}44` }}
        >
          <MessageCircle size={24} style={{ color: app.colors[1] }} />
        </div>
        <h3 className="text-white text-2xl md:text-[28px] font-semibold tracking-tight">
          Prefer a human?
        </h3>
        <p className="text-white/55 text-[15px] leading-relaxed mt-3 flex-1">
          Every {app.name} plan includes a dedicated support team. One button, and
          you're talking to someone who knows the product inside out — by chat,
          screenshot, recording, or a remote session on your screen.
        </p>

        <AnimatePresence mode="wait">
          {!open ? (
            <motion.button
              key="cta"
              exit={{ opacity: 0, y: -6 }}
              onClick={() => setOpen(true)}
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[15px] font-semibold text-white transition-transform hover:scale-[1.02] active:scale-[0.98]"
              style={{ background: `linear-gradient(135deg, ${app.colors[0]}, ${app.colors[1]})` }}
            >
              Contact Support <ChevronRight size={16} />
            </motion.button>
          ) : (
            <motion.div
              key="options"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 rounded-2xl border border-white/10 overflow-hidden divide-y divide-white/10"
            >
              {CONTACT_OPTIONS.map((o, i) => (
                <div key={o.title}>
                  <button
                    onClick={() => setSelected(selected === i ? null : i)}
                    aria-expanded={selected === i}
                    className="w-full flex items-center gap-4 px-5 py-4 text-left hover:bg-white/[0.06] transition-colors group"
                  >
                    <span
                      className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ background: `${app.colors[0]}1f`, color: app.colors[0] }}
                    >
                      <o.icon size={18} />
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="block text-white text-[14.5px] font-semibold">{o.title}</span>
                      <span className="block text-white/45 text-[12.5px] leading-snug mt-0.5">{o.sub}</span>
                    </span>
                    <ChevronRight
                      size={16}
                      className={`text-white/30 group-hover:text-white/70 transition-all ${selected === i ? 'rotate-90 text-white/70' : 'group-hover:translate-x-0.5'}`}
                    />
                  </button>
                  <AnimatePresence>
                    {selected === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pt-1 flex flex-col gap-3">
                          <p className="text-white/60 text-[13px] leading-relaxed">{o.detail}</p>
                          <a
                            href={`mailto:hello@dyzack.com?subject=${encodeURIComponent(`${app.name} support — ${o.title}`)}`}
                            className="inline-flex w-fit items-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-semibold text-white transition-transform hover:scale-[1.03]"
                            style={{ background: `linear-gradient(135deg, ${app.colors[0]}, ${app.colors[1]})` }}
                          >
                            Email the team <ChevronRight size={13} />
                          </a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

type DxAppT = DxApp

export default function SupportSection({ app }: { app: DxAppT }) {
  return (
    <section id="support" className="bg-black py-24 md:py-32 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="text-center mb-16">
          <p className="text-white/50 text-sm font-semibold tracking-[0.25em] uppercase">Support</p>
          <h2 className="text-white text-4xl md:text-6xl font-semibold tracking-tighter mt-4">
            Help, the moment you need it.
          </h2>
          <p className="text-white/50 text-lg mt-5 max-w-2xl mx-auto">
            Ask Marvin anything and get clear, step-by-step guidance around {app.name} —
            or reach a real specialist in one tap.
          </p>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-6 items-stretch">
          <Reveal>
            <Assistant app={app} />
          </Reveal>
          <Reveal delay={0.12}>
            <ContactSupport app={app} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
