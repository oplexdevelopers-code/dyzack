import { useEffect, useState } from 'react'
import { Link, useParams, Navigate } from 'react-router'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronRight, Sparkles } from 'lucide-react'
import { apps } from '@/data/apps'
import { askMarvin } from '@/data/askMarvin'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Reveal from '@/components/Reveal'
import DeviceShot from '@/components/DeviceShot'
import CommandCentre from '@/components/CommandCentre'
import SupportSection from '@/components/Support'
import ProductLegalLinks from '@/components/ProductLegalLinks'
import DemoFilm from '@/components/DemoFilm'
import Testimonial from '@/components/Testimonial'
import { useCurrency } from '@/components/Currency'

type DxAppT = (typeof apps)[number]

function Hero({ app }: { app: DxAppT }) {
  const [c1, c2] = app.colors
  const { currency, symbol } = useCurrency()
  return (
    <section className="relative bg-black min-h-screen flex flex-col items-center justify-center overflow-hidden pt-32 pb-20">
      {/* stage lighting */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 55% 42% at 50% 34%, ${c1}38 0%, transparent 68%),
            radial-gradient(ellipse 80% 55% at 50% 110%, ${c2}18 0%, transparent 60%)
          `,
        }}
      />
      {/* spotlight cone behind icon */}
      <div
        className="absolute left-1/2 -translate-x-1/2 top-[6%] w-[520px] h-[520px] pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${c1}30 0%, transparent 62%)`,
          filter: 'blur(10px)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.75, y: 80 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        <DeviceShot icon={app.icon} colors={app.colors} size={230} float={false} glow={app.id === 'dxdocs' ? 0.32 : 0.5} />
      </motion.div>

      <div className="relative text-center px-6 mt-6 max-w-4xl">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="text-sm font-semibold tracking-[0.35em] uppercase"
          style={{ color: c1 }}
        >
          {app.domain}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-6xl md:text-9xl font-semibold tracking-tighter mt-5 bg-clip-text text-transparent"
          style={{ backgroundImage: `linear-gradient(135deg, #ffffff 25%, ${c2} 95%)` }}
        >
          {app.name}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.75 }}
          className="text-white/70 text-2xl md:text-4xl mt-7 leading-tight font-medium tracking-tight"
        >
          {app.heroLine}
          <br />
          <span className="text-white">{app.heroSub}</span>
        </motion.p>

        {/* impact statement */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.95 }}
          className="mt-10 mx-auto max-w-2xl rounded-3xl border border-white/10 bg-white/[0.045] backdrop-blur-xl px-8 py-6"
        >
          <p className="text-white/55 text-base md:text-lg leading-relaxed">{app.impact}</p>
        </motion.div>

        {/* Marvin lock-up — DxKey only */}
        {app.id === 'dxkey' && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.05 }}
            className="mt-8 flex flex-col items-center gap-3"
          >
            <img src="/icons/marvin.png" alt="Marvin, your intelligent assistant" className="w-16 h-16 md:w-20 md:h-20" />
            <p className="text-2xl md:text-3xl font-semibold tracking-tight leading-tight">
              <span className="text-white">Marvin.</span>{' '}
              <span className="text-[#64D2FF]">Your Intelligent Assistant.</span>
            </p>
            <p className="text-base md:text-lg font-medium bg-gradient-to-r from-[#087BFF] to-[#3157D5] bg-clip-text text-transparent">
              For life, family and business.
            </p>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.15 }}
          className="flex items-center justify-center gap-6 mt-10"
        >
          <a
            href="#pricing"
            className="text-white font-medium rounded-full px-8 py-3.5 text-sm transition-transform hover:scale-105 shadow-lg"
            style={{ background: `linear-gradient(135deg, ${c1}, ${c2})`, boxShadow: `0 12px 32px ${c1}55` }}
          >
            From {symbol}{currency === 'GBP' && app.tiers[0].gbp ? app.tiers[0].gbp : app.tiers[0].price}{app.tiers[0].period}
          </a>
          <a href="#command-centre" className="text-white/70 hover:text-white text-sm font-medium flex items-center gap-1 transition-colors">
            Command Centre <ChevronRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

/**
 * Film — the ~10s silent product film, placed directly after the hero
 * (name → proposition → film). Raw on black: no frame, glow or overlay.
 * Tightened spacing so the film peeks above the fold on most screens,
 * rewarding a hero-icon tap with motion the moment it lands.
 */
function Film({ app }: { app: DxAppT }) {
  return (
    <section id="film" className="bg-black pt-10 pb-20 md:pt-14 md:pb-24 border-t border-white/[0.06] overflow-hidden scroll-mt-14">
      <Reveal className="max-w-5xl mx-auto px-6">
        <img
          src={`/films/${app.icon}.jpg`}
          alt={`${app.name} brand frame`}
          className="w-full block"
        />
        <p className="text-white/45 text-center text-[15px] leading-relaxed max-w-2xl mx-auto mt-8 text-balance">
          {app.filmCaption}
        </p>
      </Reveal>
    </section>
  )
}

/**
 * DemoFilm — the portrait "see it working" showcase, placed immediately after
 * the hero proposition: name → proposition → demo → evidence → features.
 */
function DemoFilmSection({ app }: { app: DxAppT }) {
  return (
    <section className="bg-black pt-6 pb-20 md:pt-8 md:pb-24 overflow-hidden">
      <Reveal className="max-w-5xl mx-auto px-6 flex flex-col items-center">
        <p className="text-white/40 text-sm font-semibold tracking-[0.25em] uppercase text-center">
          See what it can do
        </p>
        <div className="mt-8 w-full max-w-[300px] md:max-w-[340px]">
          <DemoFilm slug={`${app.icon}-demo`} label={`${app.name} demonstration film`} className="w-full" />
        </div>
      </Reveal>
    </section>
  )
}

/** Tap-to-play customer voices — quiet cards, after the evidence, before pricing. */
function VoiceSection({ app }: { app: DxAppT }) {
  if (!app.voices?.length) return null
  return (
    <section className="bg-black py-24 md:py-28 border-t border-white/[0.06] overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="text-center mb-12">
          <p className="text-white/50 text-sm font-semibold tracking-[0.25em] uppercase">In their words</p>
          <h2 className="text-white text-4xl md:text-5xl font-semibold tracking-tighter mt-4">
            Someone like you.
          </h2>
          <p className="text-white/45 text-sm mt-4">Customer stories · illustrative</p>
        </Reveal>
        <Reveal>
          <Testimonial voices={app.voices} colors={app.colors} />
        </Reveal>
      </div>
    </section>
  )
}

function Evidence({ app }: { app: DxAppT }) {
  const [c1, c2] = app.colors
  return (
    <section className="bg-black py-24 md:py-28 border-t border-white/[0.06] overflow-hidden">
      <div className="max-w-5xl mx-auto px-6">
        <Reveal className="text-center mb-12">
          <p className="text-sm font-semibold tracking-[0.25em] uppercase" style={{ color: c2 }}>In action</p>
          <h2 className="text-white text-4xl md:text-5xl font-semibold tracking-tighter mt-4">
            See {app.name} at work.
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="relative">
            <div
              className="absolute -inset-10 pointer-events-none"
              style={{ background: `radial-gradient(ellipse 60% 55% at 50% 50%, ${c1}26 0%, transparent 70%)` }}
            />
            <div
              className="relative rounded-3xl overflow-hidden"
              style={{ boxShadow: `0 40px 90px rgba(0,0,0,0.6), 0 0 0 1px ${c2}33, 0 0 60px ${c1}22` }}
            >
              <img
                src={`/evidence/${app.icon}.png`}
                alt={`${app.name} in action`}
                loading="lazy"
                className="w-full block"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function AskMarvin({ app }: { app: DxAppT }) {
  const [c1, c2] = app.colors
  const pairs = askMarvin[app.id] ?? []
  const [asked, setAsked] = useState<number[]>([])
  const [typed, setTyped] = useState<string[]>([])
  const [draft, setDraft] = useState('')
  const ask = (i: number) => setAsked((prev) => (prev.includes(i) ? prev : [...prev, i]))
  const askTyped = (e: React.FormEvent) => {
    e.preventDefault()
    const q = draft.trim()
    if (!q) return
    setTyped((prev) => [...prev, q])
    setDraft('')
  }
  if (!pairs.length) return null
  return (
    <section className="bg-black pb-24 md:pb-28 overflow-hidden">
      <div className="max-w-3xl mx-auto px-6">
        <Reveal className="text-center mb-10">
          <p className="text-sm font-semibold tracking-[0.25em] uppercase" style={{ color: c2 }}>Ask Marvin</p>
          <h2 className="text-white text-4xl md:text-5xl font-semibold tracking-tighter mt-4">
            Ask Marvin. About anything.
          </h2>
          <p className="text-white/50 text-base md:text-lg mt-4 max-w-xl mx-auto">
            Your intelligent assistant reads everything {app.name} holds — and answers in plain language. Try it.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-5 md:p-7">
            {/* conversation */}
            <div className="flex flex-col gap-4 min-h-[72px]">
              {asked.length === 0 && (
                <div className="flex items-center gap-3 text-white/40 text-sm">
                  <img src="/icons/marvin.png" alt="" className="w-8 h-8" />
                  <span>Pick a question below — I’ll answer from your {app.name} data.</span>
                </div>
              )}
              <AnimatePresence>
                {asked.map((i) => (
                  <div key={i} className="contents">
                    <motion.div
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                      className="self-end max-w-[85%] rounded-2xl rounded-br-md px-4 py-3 text-[15px] font-medium text-white"
                      style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
                    >
                      {pairs[i].q}
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.45 }}
                      className="self-start max-w-[92%] flex items-start gap-3"
                    >
                      <img src="/icons/marvin.png" alt="Marvin" className="w-8 h-8 shrink-0 mt-1" />
                      <div className="rounded-2xl rounded-tl-md bg-white/[0.07] border border-white/[0.08] px-4 py-3 text-[15px] leading-relaxed text-white/85">
                        {pairs[i].a}
                      </div>
                    </motion.div>
                  </div>
                ))}
                {typed.map((q, i) => (
                  <div key={`t-${i}`} className="contents">
                    <motion.div
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                      className="self-end max-w-[85%] rounded-2xl rounded-br-md px-4 py-3 text-[15px] font-medium text-white"
                      style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
                    >
                      {q}
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.45 }}
                      className="self-start max-w-[92%] flex items-start gap-3"
                    >
                      <img src="/icons/marvin.png" alt="Marvin" className="w-8 h-8 shrink-0 mt-1" />
                      <div className="rounded-2xl rounded-tl-md bg-white/[0.07] border border-white/[0.08] px-4 py-3 text-[15px] leading-relaxed text-white/85">
                        In the live {app.name}, I’d answer that from your own data in seconds.
                        In this demo, try one of the example questions — they show you how I think.
                      </div>
                    </motion.div>
                  </div>
                ))}
              </AnimatePresence>
            </div>
            {/* suggested questions */}
            {asked.length < pairs.length && (
              <div className="flex flex-wrap gap-2 mt-6">
                {pairs.map((p, i) =>
                  asked.includes(i) ? null : (
                    <button
                      key={i}
                      onClick={() => ask(i)}
                      className="rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-sm text-white/75 transition-all hover:text-white hover:border-white/30 hover:bg-white/[0.09]"
                    >
                      {p.q}
                    </button>
                  ),
                )}
              </div>
            )}
            {/* input pill — type anything, Marvin answers honestly */}
            <form
              onSubmit={askTyped}
              className="mt-6 flex items-center gap-3 rounded-full border border-white/12 bg-black/40 px-5 py-3 transition-colors focus-within:border-white/25"
            >
              <Sparkles size={16} style={{ color: c2 }} className="shrink-0" />
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Ask Marvin anything…"
                aria-label={`Ask Marvin about ${app.name}`}
                className="flex-1 min-w-0 bg-transparent text-white text-sm placeholder:text-white/35 outline-none"
              />
              {draft.trim() && (
                <button
                  type="submit"
                  className="shrink-0 rounded-full px-3.5 py-1 text-[12px] font-semibold text-white"
                  style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
                >
                  Ask
                </button>
              )}
            </form>
            {/* bridge to the support guide */}
            <div className="mt-5 flex justify-center">
              <a
                href="#support"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-[13px] font-medium text-white/60 transition-all hover:text-white hover:border-white/25 hover:bg-white/[0.08]"
              >
                New to {app.name}? Marvin can show you around <ChevronRight size={14} />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function CreateWithMarvin({ app }: { app: DxAppT }) {
  const [c1, c2] = app.colors
  const [stage, setStage] = useState(0)
  const industries = ['Care', 'Healthcare', 'Property', 'Hospitality', 'Retail', 'Construction', 'Professional Services', 'Education', 'Charity']
  return (
    <section className="bg-black py-24 md:py-28 border-t border-white/[0.06] overflow-hidden">
      <div className="max-w-3xl mx-auto px-6">
        <Reveal className="text-center mb-10">
          <p className="text-sm font-semibold tracking-[0.25em] uppercase" style={{ color: c2 }}>Create with Marvin</p>
          <h2 className="text-white text-4xl md:text-5xl font-semibold tracking-tighter mt-4">
            What do you need?
          </h2>
          <p className="text-white/50 text-base md:text-lg mt-4 max-w-xl mx-auto">
            No library to search. No template to adapt. Ask — and Marvin creates the document your organisation actually needs.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-5 md:p-7">
            <div className="flex flex-col gap-4 min-h-[72px]">
              <AnimatePresence mode="wait">
                {stage === 0 && (
                  <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-3 text-white/40 text-sm">
                    <img src="/icons/marvin.png" alt="" className="w-8 h-8" />
                    <span>Describe the document — I’ll handle the rest.</span>
                  </motion.div>
                )}
                {stage >= 1 && (
                  <motion.div
                    key="req"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="self-end max-w-[85%] rounded-2xl rounded-br-md px-4 py-3 text-[15px] font-medium text-white"
                    style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
                  >
                    Create my safeguarding policy.
                  </motion.div>
                )}
                {stage >= 2 && (
                  <motion.div
                    key="qs"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="self-start max-w-[92%] flex items-start gap-3"
                  >
                    <img src="/icons/marvin.png" alt="Marvin" className="w-8 h-8 shrink-0 mt-1" />
                    <div className="rounded-2xl rounded-tl-md bg-white/[0.07] border border-white/[0.08] px-4 py-3 text-[15px] leading-relaxed text-white/85">
                      I already know you’re a supported-living provider regulated by the CQC in England — so just three things:
                      <ul className="mt-2 space-y-1 text-white/65">
                        <li>· Who is your safeguarding lead?</li>
                        <li>· Should I include your existing company wording?</li>
                        <li>· Annual review, or every six months?</li>
                      </ul>
                    </div>
                  </motion.div>
                )}
                {stage >= 3 && (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="self-start max-w-[92%] flex items-start gap-3"
                  >
                    <img src="/icons/marvin.png" alt="Marvin" className="w-8 h-8 shrink-0 mt-1" />
                    <div className="rounded-2xl rounded-tl-md border px-4 py-3.5 w-full" style={{ borderColor: `${c1}55`, background: `${c1}14` }}>
                      <div className="flex items-center gap-2.5">
                        <Check size={16} style={{ color: c1 }} className="shrink-0" />
                        <p className="text-white font-semibold text-[15px]">Safeguarding Policy — ready for review.</p>
                      </div>
                      <p className="text-white/60 text-sm mt-2 leading-relaxed">
                        Written for your service, your regulator and your branding — roles, review dates and version control already in place. Edit anything.
                      </p>
                      <div className="flex flex-wrap gap-2 mt-3">
                        <span className="rounded-full text-[12px] font-semibold text-white px-3.5 py-1.5" style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}>Review the policy</span>
                        <span className="rounded-full border border-white/15 text-[12px] font-medium text-white/70 px-3.5 py-1.5">Send for approval</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            {stage < 3 ? (
              <button
                onClick={() => setStage((s) => s + 1)}
                className="mt-6 w-full flex items-center gap-3 rounded-full border border-white/12 bg-black/40 px-5 py-3 text-left transition-colors hover:border-white/25 group"
              >
                <Sparkles size={16} style={{ color: c2 }} className="shrink-0" />
                <span className="flex-1 text-white/45 text-sm group-hover:text-white/60 transition-colors">
                  {stage === 0 ? 'Create my safeguarding policy…' : stage === 1 ? 'Tap to see what Marvin asks' : 'Tap to see the result'}
                </span>
                <ChevronRight size={15} className="text-white/30 shrink-0" />
              </button>
            ) : (
              <button
                onClick={() => setStage(0)}
                className="mt-6 mx-auto flex items-center gap-1.5 text-white/40 hover:text-white/70 text-[13px] transition-colors"
              >
                Watch it again
              </button>
            )}
          </div>
        </Reveal>
        {/* industries band */}
        <Reveal delay={0.15} className="mt-14 text-center">
          <p className="text-white/70 text-sm font-semibold tracking-wide">Whatever your world — Marvin builds the right document environment.</p>
          <div className="flex flex-wrap justify-center gap-2 mt-5">
            {industries.map((ind) => (
              <span key={ind} className="rounded-full border border-white/12 bg-white/[0.04] px-4 py-1.5 text-[13px] text-white/60">
                {ind}
              </span>
            ))}
          </div>
        </Reveal>
        {/* compliance forms beat */}
        <Reveal delay={0.2} className="mt-16">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 md:p-9">
            <p className="text-sm font-semibold tracking-[0.25em] uppercase" style={{ color: c2 }}>Compliance that happens — not just exists</p>
            <p className="text-white/70 text-base md:text-lg mt-4 leading-relaxed">
              Your policies live here. So does the proof they were followed. Staff complete observational training, supervisions and audits on any device — each submission files itself under the right category, triggers the right reminder, and builds your governance trail automatically.
            </p>
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-black/40 px-5 py-4">
              <img src="/icons/marvin.png" alt="Marvin" className="w-8 h-8 shrink-0 mt-0.5" />
              <p className="text-white/80 text-[15px] leading-relaxed">
                “Night-shift observations are due this week — shall I schedule them and remind the team?”
              </p>
            </div>
            <p className="text-white/40 text-[13px] mt-5">
              Available as optional modules — Observational Training, Supervision &amp; Appraisal Records, Audits &amp; Inspections. See pricing below.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function WhatYouGet({ app }: { app: DxAppT }) {  const [c1, c2] = app.colors
  return (
    <section className="bg-black py-24 md:py-28 border-t border-white/[0.06]">
      <div className="max-w-4xl mx-auto px-6">
        <Reveal className="text-center mb-12">
          <p className="text-sm font-semibold tracking-[0.25em] uppercase" style={{ color: c2 }}>What you get</p>
          <h2 className="text-white text-4xl md:text-5xl font-semibold tracking-tighter mt-4">
            {app.name}, in plain terms.
          </h2>
        </Reveal>
        <div className="grid sm:grid-cols-2 gap-3 max-w-2xl mx-auto">
          {app.outcomes.map((o, i) => (
            <Reveal key={o} delay={i * 0.05}>
              <div className="flex items-center gap-3 rounded-2xl bg-white/[0.05] border border-white/[0.07] px-5 py-4 h-full">
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
                />
                <span className="text-white/85 text-[15px] font-medium leading-snug">{o}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Features({ app }: { app: DxAppT }) {
  const [c1] = app.colors
  return (
    <>
      {app.lifecycle && (
        <section className="bg-[#f5f5f7] py-16 md:py-20 border-y border-black/[0.06]">
          <div className="max-w-4xl mx-auto px-6">
            <Reveal className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3">
              {app.lifecycle.map((step, i) => (
                <span key={step} className="flex items-center gap-4">
                  <span
                    className="text-[#1d1d1f] text-lg md:text-2xl font-semibold tracking-tight"
                  >
                    {step}
                  </span>
                  {i < app.lifecycle!.length - 1 && (
                    <ChevronRight size={18} style={{ color: c1 }} className="shrink-0" />
                  )}
                </span>
              ))}
            </Reveal>
          </div>
        </section>
      )}
      {app.features.map((f, i) => (
        <section key={i} className={`${f.dark ? 'bg-black' : 'bg-[#f5f5f7]'} py-24 md:py-32`}>
          <div className="max-w-4xl mx-auto px-6 text-center">
            <Reveal>
              <p
                className="text-sm font-semibold tracking-[0.25em] uppercase"
                style={{ color: app.colors[0] }}
              >
                {f.eyebrow}
              </p>
              <h2
                className={`text-4xl md:text-6xl font-semibold tracking-tighter mt-4 ${
                  f.dark ? 'text-white' : 'text-[#1d1d1f]'
                }`}
              >
                {f.title}
              </h2>
              <p
                className={`text-lg md:text-xl mt-7 leading-relaxed max-w-2xl mx-auto ${
                  f.dark ? 'text-white/60' : 'text-[#6e6e73]'
                }`}
              >
                {f.body}
              </p>
            </Reveal>
          </div>
        </section>
      ))}
    </>
  )
}

function KeyFeatures({ app }: { app: DxAppT }) {
  return (
    <section className="bg-[#f5f5f7] py-24 md:py-28">
      <div className="max-w-5xl mx-auto px-6">
        <Reveal className="text-center mb-14">
          <p className="text-[#6e6e73] text-sm font-semibold tracking-[0.25em] uppercase">Capabilities</p>
          <h2 className="text-[#1d1d1f] text-4xl md:text-5xl font-semibold tracking-tighter mt-4">
            Everything {app.name} can do.
          </h2>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {app.keyFeatures.map((f, i) => (
            <Reveal key={f} delay={(i % 4) * 0.05}>
              <div className="flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3.5 shadow-[0_2px_12px_rgba(0,0,0,0.04)] h-full">
                <Check size={15} className="shrink-0" style={{ color: app.colors[0] }} />
                <span className="text-[#1d1d1f] text-[13px] font-medium leading-snug">{f}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function monthlyOf(annual: string) {
  const p = parseFloat(annual)
  const m = Math.round(p * 1.2 * 100) / 100
  return m % 1 === 0 ? m.toFixed(0) : m.toFixed(2).replace(/0$/, '')
}

function Pricing({ app }: { app: DxAppT }) {
  const [c1, c2] = app.colors
  const [annual, setAnnual] = useState(true)
  const { currency, symbol } = useCurrency()
  const tierPrice = (t: DxAppT['tiers'][number]) => (currency === 'GBP' && t.gbp ? t.gbp : t.price)
  return (
    <section id="pricing" className="bg-[#f5f5f7] py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="text-center mb-12">
          <p className="text-[#6e6e73] text-sm font-semibold tracking-[0.25em] uppercase">Three ways in</p>
          <h2 className="text-[#1d1d1f] text-5xl md:text-6xl font-semibold tracking-tighter mt-4">
            Choose your {app.name}.
          </h2>
          <p className="text-[#6e6e73] text-lg mt-5 [text-wrap:balance] max-w-xl mx-auto">
            {app.pricingNote}. {app.trial ?? '14-day free trial.'}
          </p>
          {app.pricingFoot && (
            <p className="text-[#86868b] text-sm mt-4">
              {app.pricingFoot}
            </p>
          )}
        </Reveal>

        <Reveal className="max-w-2xl mx-auto mb-12">
          <div className="rounded-2xl px-6 py-4 text-center bg-black/[0.04]" style={{ boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.08)' }}>
            <p className="text-[#1d1d1f] text-sm font-semibold">
              {app.launchTitle ?? (app.id === 'dxkey' ? 'Fair, flexible and transparent.' : 'Launch offer.')}
            </p>
            <p className="text-[#6e6e73] text-sm mt-1">
              {app.launchOffer ?? 'Subscribe annually and your first year is 30% less — with complimentary implementation and priority scheduling. Available for a limited period.'}
            </p>
          </div>
        </Reveal>

        <Reveal className="max-w-2xl mx-auto mb-14 text-center">
          <p className="text-[#1d1d1f] text-base font-semibold tracking-tight">{app.transition?.title ?? 'DxTransition.'}</p>
          <p className="text-[#6e6e73] text-sm mt-2 leading-relaxed">
            {app.transition?.body ?? `Your people, your records, your history — moved into ${app.name} with care, checked with you at every step. From £495 per application, quoted after we understand your data. No surprises, ever.`}
          </p>
        </Reveal>

        {/* billing toggle */}
        {app.pricingAnnual !== false && (
          <Reveal className="flex justify-center mb-14">
            <div className="inline-flex items-center rounded-full bg-black/[0.06] p-1.5">
              {([['Annual', true], ['Monthly', false]] as const).map(([label, isAnnual]) => (
                <button
                  key={label}
                  onClick={() => setAnnual(isAnnual)}
                  className={`relative rounded-full px-6 py-2 text-sm font-semibold transition-all duration-300 ${
                    annual === isAnnual ? 'bg-black text-white shadow-md' : 'text-[#6e6e73] hover:text-black'
                  }`}
                >
                  {label}
                  {isAnnual && (
                    <span className={`ml-1.5 text-[11px] font-bold ${annual === isAnnual ? 'text-[#30D158]' : 'text-[#30D158]/70'}`}>
                      −17%
                    </span>
                  )}
                </button>
              ))}
            </div>
          </Reveal>
        )}

        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {app.tiers.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.12} className="h-full">
              <div
                className={`relative h-full rounded-[28px] p-8 flex flex-col transition-transform duration-500 hover:-translate-y-2 ${
                  t.featured ? 'text-white' : 'bg-white text-[#1d1d1f]'
                }`}
                style={
                  t.featured
                    ? {
                        background: `linear-gradient(165deg, ${c1} 0%, ${c2} 130%)`,
                        boxShadow: `0 30px 70px ${c1}45`,
                      }
                    : { boxShadow: '0 8px 30px rgba(0,0,0,0.06)' }
                }
              >
                {t.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-black text-white text-[11px] font-semibold tracking-widest uppercase rounded-full px-4 py-1.5">
                    Most popular
                  </span>
                )}
                <p className={`text-sm font-semibold tracking-widest uppercase ${t.featured ? 'text-white/80' : 'text-[#6e6e73]'}`}>
                  {t.name}
                </p>
                <div className="flex items-baseline gap-1 mt-3">
                  <span className="text-5xl font-semibold tracking-tighter">
                    {symbol}{annual ? tierPrice(t) : monthlyOf(tierPrice(t))}
                  </span>
                  <span className={t.featured ? 'text-white/70' : 'text-[#6e6e73]'}>{t.period}</span>
                </div>
                <p className={`text-[12px] mt-1 ${t.featured ? 'text-white/60' : 'text-[#86868b]'}`}>
                  {app.pricingAnnual === false ? '+ VAT · no hidden costs' : annual ? 'billed annually' : 'billed monthly'}
                </p>
                <p className={`text-[12px] mt-1.5 leading-snug ${t.featured ? 'text-white/65' : 'text-[#6e6e73]'}`}>
                  {app.unitDef}
                </p>
                {t.allowance && (
                  <div className={`mt-3 rounded-xl px-3.5 py-2.5 ${t.featured ? 'bg-white/15' : 'bg-black/[0.05]'}`}>
                    <p className={`text-[13px] font-semibold ${t.featured ? 'text-white' : 'text-[#1d1d1f]'}`}>
                      {t.allowance} included
                    </p>
                    {t.overage && (
                      <p className={`text-[11.5px] mt-0.5 leading-snug ${t.featured ? 'text-white/70' : 'text-[#86868b]'}`}>
                        {t.overage}
                      </p>
                    )}
                  </div>
                )}
                <p className={`mt-2 text-sm font-medium ${t.featured ? 'text-white/85' : 'text-[#6e6e73]'}`}>
                  {t.tagline}
                </p>
                <div className={`my-6 h-px ${t.featured ? 'bg-white/25' : 'bg-black/10'}`} />
                <ul className="flex flex-col gap-3.5 flex-1">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm leading-snug">
                      <Check size={16} className={`shrink-0 mt-0.5 ${t.featured ? 'text-white' : ''}`} style={t.featured ? undefined : { color: c1 }} />
                      <span className={t.featured ? 'text-white/90' : 'text-[#1d1d1f]'}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={`mt-8 w-full rounded-full py-3 text-sm font-semibold transition-transform hover:scale-[1.03] inline-block text-center ${
                    t.featured ? 'bg-white text-black' : 'text-white'
                  }`}
                  style={t.featured ? undefined : { background: `linear-gradient(135deg, ${c1}, ${c2})` }}
                >
                  {t.cta}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="max-w-2xl mx-auto mt-16 text-center">
          <p className="text-[#6e6e73] text-sm leading-relaxed">
            {app.pricingAnnual === false ? (
              <>
                Questions about which plan fits?{' '}
                <a
                  href={`mailto:hello@dyzack.com?subject=${encodeURIComponent(`${app.name} question`)}`}
                  className="font-medium hover:underline"
                  style={{ color: c1 }}
                >
                  Talk to a real person — replies within one working day
                </a>
                .
              </>
            ) : (
              <>
                Tell us about your organisation — how many people, what you're running today — and{' '}
                <a
                  href={`mailto:hello@dyzack.com?subject=${encodeURIComponent(`${app.name} quote request`)}`}
                  className="font-medium hover:underline"
                  style={{ color: c1 }}
                >
                  we'll confirm a tailored quote within one working day
                </a>
                .
              </>
            )}
          </p>
        </Reveal>

        {/* risk removal — the exit is as easy as the entry */}
        <Reveal className="max-w-3xl mx-auto mt-10">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-x-10 gap-y-3 text-center">
            {['Cancel anytime', 'Your data exports with you', 'No lock-in, ever'].map((line) => (
              <p key={line} className="flex items-center gap-2 text-[#1d1d1f] text-sm font-medium">
                <Check size={15} style={{ color: c1 }} className="shrink-0" />
                {line}
              </p>
            ))}
          </div>
        </Reveal>

        {/* optional add-ons */}
        {app.addOns && (
          <Reveal className="mt-16">
            <p className="text-center text-[#6e6e73] text-sm font-semibold tracking-[0.25em] uppercase mb-3">Optional add-ons</p>
            <p className="text-center text-[#1d1d1f] text-2xl md:text-3xl font-semibold tracking-tighter mb-10">
              Build the platform that suits your business.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {app.addOns.map((a) => (
                <div key={a.name} className="rounded-3xl bg-white p-6 shadow-[0_4px_20px_rgba(0,0,0,0.05)] h-full">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="text-[#1d1d1f] font-semibold tracking-tight">{a.name}</p>
                    <p className="text-sm font-semibold shrink-0" style={{ color: c1 }}>from {a.price}</p>
                  </div>
                  <p className="text-[#6e6e73] text-sm mt-2 leading-relaxed">{a.body}</p>
                </div>
              ))}
            </div>
          </Reveal>
        )}
        {app.id !== 'dxkey' && (
        <Reveal delay={0.2} className="text-center mt-10">
          <p className="text-[#6e6e73] text-sm">
            Or run the whole company on{' '}
            <Link to="/#suite" className="text-[#0071e3] hover:underline font-medium">Dyzack Suite</Link> — all eight apps from {currency === 'GBP' ? '£395' : '$495'}/month per organisation, every person included. Around 40% less than buying them apart — a fraction of assembling the old way.
          </p>
        </Reveal>
        )}
        <Reveal delay={0.2} className="text-center mt-6">
          <ProductLegalLinks id={app.id} name={app.name} />
        </Reveal>
      </div>
    </section>
  )
}

function AskAct({ app }: { app: DxAppT }) {
  const a = app.askAct
  if (!a) return null
  const [c1, c2] = app.colors
  return (
    <section className="bg-black py-24 md:py-32 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-14 md:gap-20">
          <Reveal>
            <h2 className="text-white text-4xl md:text-5xl font-semibold tracking-tighter">{a.askTitle}</h2>
            <p className="text-white/50 text-base md:text-lg mt-4 leading-relaxed">
              You’re not searching for a file. You’re asking your information.
            </p>
            <ul className="mt-8 flex flex-col gap-4">
              {a.asks.map((q, i) => (
                <Reveal key={q} delay={i * 0.04}>
                  <li className="text-white/80 text-[15px] md:text-base leading-snug border-l-2 pl-4" style={{ borderColor: `${c1}66` }}>{q}</li>
                </Reveal>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.12}>
            <h2 className="text-white text-4xl md:text-5xl font-semibold tracking-tighter">{a.actTitle}</h2>
            <p className="text-white/50 text-base md:text-lg mt-4 leading-relaxed">
              Finding the answer is only the beginning. Tell {app.module} what happens next.
            </p>
            <ul className="mt-8 flex flex-col gap-4">
              {a.acts.map((q, i) => (
                <Reveal key={q} delay={i * 0.04}>
                  <li className="text-white/80 text-[15px] md:text-base leading-snug border-l-2 pl-4" style={{ borderColor: `${c2}66` }}>{q}</li>
                </Reveal>
              ))}
            </ul>
            <p className="text-white/45 text-sm mt-8 leading-relaxed">
              {app.name} prepares, recommends and assists — important decisions always stay with you.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function TrustPillars({ app }: { app: DxAppT }) {
  if (!app.pillars) return null
  const [c1] = app.colors
  return (
    <section className="bg-black py-24 md:py-28 border-t border-white/[0.06]">
      <div className="max-w-5xl mx-auto px-6">
        <Reveal className="text-center mb-14">
          <p className="text-sm font-semibold tracking-[0.25em] uppercase" style={{ color: c1 }}>Why you can trust it</p>
          <h2 className="text-white text-4xl md:text-5xl font-semibold tracking-tighter mt-4">
            Built to earn your confidence.
          </h2>
        </Reveal>
        <div className="grid sm:grid-cols-2 gap-4">
          {app.pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <div
                className="rounded-3xl p-7 h-full"
                style={{ background: 'linear-gradient(165deg, rgba(255,255,255,0.06), rgba(255,255,255,0.015))', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.08)' }}
              >
                <p className="text-white font-semibold text-lg tracking-tight">{p.title}</p>
                <p className="text-white/55 text-[15px] mt-3 leading-relaxed">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2} className="text-center mt-12">
          <p className="text-white/40 text-sm tracking-wide">Upload it. Connect it. Ask it. Act on it. The intelligence happens in the background.</p>
        </Reveal>
      </div>
    </section>
  )
}

function AppQuote({ app }: { app: DxAppT }) {
  return (
    <section className="bg-black py-28 md:py-40">
      <Reveal className="max-w-4xl mx-auto px-6 text-center">
        <p
          className="text-4xl md:text-6xl font-semibold tracking-tighter leading-[1.08] bg-clip-text text-transparent"
          style={{ backgroundImage: `linear-gradient(120deg, #ffffff 30%, ${app.colors[1]} 100%)` }}
        >
          “{app.quote}”
        </p>
        <p className="text-white/40 mt-8 text-sm tracking-wide">{app.quoteBy}</p>
      </Reveal>
    </section>
  )
}

function MoreApps({ current }: { current: string }) {
  const others = apps.filter((a) => a.id !== current)
  return (
    <section className="bg-black border-t border-white/10 py-20">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <p className="text-white/40 text-sm font-semibold tracking-[0.25em] uppercase text-center mb-10">
            {apps.find((a) => a.id === current)?.moreAppsLine ?? 'Seven more. Same soul.'}
          </p>
          <div className="flex justify-center gap-5 md:gap-8 flex-wrap">
            {others.map((a, i) => (
              <Reveal key={a.id} delay={i * 0.05}>
                <Link to={`/apps/${a.id}`} className="group flex flex-col items-center gap-3">
                  <div className="transition-transform duration-500 group-hover:-translate-y-2 group-hover:scale-110">
                    <DeviceShot icon={a.icon} colors={a.colors} size={64} float={false} />
                  </div>
                  <span className="text-white/50 group-hover:text-white text-xs font-medium transition-colors">
                    {a.name}
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default function AppPage() {
  const { appId } = useParams()
  const app = apps.find((a) => a.id === appId)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [appId, app])

  if (!app) return <Navigate to="/" replace />

  return (
    <div className="bg-black antialiased">
      <Nav />
      <Hero app={app} />
      <DemoFilmSection app={app} />
      <Film app={app} />
      <Evidence app={app} />
      <VoiceSection app={app} />
      <AskMarvin app={app} />
      {app.id === 'dxdocs' && <CreateWithMarvin app={app} />}
      <WhatYouGet app={app} />
      <Features app={app} />
      <AskAct app={app} />
      <KeyFeatures app={app} />
      <div id="command-centre">
        <CommandCentre app={app} />
      </div>
      <TrustPillars app={app} />
      <Pricing app={app} />
      <SupportSection app={app} />
      <AppQuote app={app} />
      {app.id === 'dxkey' && (
        <section className="bg-black pb-24 -mt-10">
          <Reveal className="text-center px-6">
            <p className="text-white/50 text-lg md:text-xl font-medium tracking-tight">
              {app.name} — the key to everything that matters.
            </p>
          </Reveal>
        </section>
      )}
      <MoreApps current={app.id} />
      <Footer />
    </div>
  )
}
