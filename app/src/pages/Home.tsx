import { Link } from 'react-router'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { useState } from 'react'
import { ArrowRight, AudioWaveform, ChevronRight, Clock, MessageSquare, UserRound } from 'lucide-react'
import { apps, bundle } from '@/data/apps'
import DeviceShot from '@/components/DeviceShot'
import AppIcon from '@/components/AppIcon'
import Reveal from '@/components/Reveal'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { useCurrency } from '@/components/Currency'

function Hero() {
  const { scrollY } = useScroll()
  const yIcons = useTransform(scrollY, [0, 600], [0, 120])
  const opacity = useTransform(scrollY, [0, 500], [1, 0])

  return (
    <section className="relative bg-black min-h-screen flex flex-col items-center justify-center overflow-hidden pt-14">
      {/* ambient halo behind ensemble — kept faint, no neon wash */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 62%, rgba(10,132,255,0.06) 0%, rgba(125,42,232,0.04) 40%, transparent 75%)',
        }}
      />
      <motion.div style={{ opacity }} className="relative z-10 text-center px-6">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="text-[#0A84FF] text-sm font-semibold tracking-[0.3em] uppercase"
        >
          Dyzack
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="text-white font-semibold tracking-tighter leading-[0.95] mt-6 text-6xl md:text-8xl lg:text-9xl"
        >
          Eight apps.
          <br />
          <span
            className="bg-clip-text text-transparent"
            style={{ backgroundImage: 'linear-gradient(90deg,#0B83FF,#5D47ED,#17C964,#10C2CE)' }}
          >
            One soul.
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-white/85 text-xl md:text-3xl mt-10 max-w-3xl mx-auto leading-snug font-medium tracking-tight"
        >
          One ecosystem for your people, time, documents, property, finance and communication.
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.62 }}
          className="text-white/50 text-base md:text-xl mt-5 max-w-2xl mx-auto leading-relaxed"
        >
          Everything connected. Everything simpler. Everything under control.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="flex items-center justify-center gap-6 mt-10"
        >
          <a
            href="#one"
            className="bg-[#0A84FF] hover:bg-[#0077ED] text-white font-medium rounded-full px-7 py-3 text-sm transition-colors"
          >
            Discover DxKey
          </a>
          <a href="#apps" className="text-[#0A84FF] hover:underline text-sm font-medium flex items-center gap-1">
            Meet the eight <ChevronRight size={16} />
          </a>
        </motion.div>
      </motion.div>

      {/* the ensemble — icons staged like a product line-up */}
      <motion.div
        style={{ y: yIcons }}
        className="relative z-10 mt-8 md:mt-10 w-full max-w-5xl px-6"
      >
        <div className="grid grid-cols-4 md:grid-cols-8 gap-x-8 gap-y-12 md:gap-x-6">
          {apps.map((a, i) => (
            <Link
              key={a.id}
              to={`/apps/${a.id}`}
              aria-label={`${a.name} — explore`}
              className="group flex flex-col items-center outline-none"
            >
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.9 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                // ponytail: zoom shrinks the layout box too (scale wouldn't), so 4 cols fit on phones
                className="max-sm:[zoom:0.7] transition-transform duration-500 group-hover:-translate-y-3 group-hover:scale-[1.05] group-focus-visible:-translate-y-3 group-focus-visible:scale-[1.05]"
              >
                <DeviceShot icon={a.icon} colors={a.colors} size={78} delay={i * 0.08} />
              </motion.div>
              <p className="text-center text-white/80 group-hover:text-white group-focus-visible:text-white text-sm font-medium mt-2 transition-colors duration-300 tracking-tight">
                {a.name}
              </p>
              <p className="text-center text-white/35 text-[11px] mt-1 leading-tight max-w-[110px]">
                {a.domain}
              </p>
            </Link>
          ))}
        </div>
      </motion.div>
      <div className="h-24" />
    </section>
  )
}

const ONE_EXAMPLES = [
  'You’ve received an insurance renewal. It is £165 more than last year and renews on 28 September. Would you like me to compare it?',
  'Three invoices are due this week. One appears overdue.',
  'This contract has changed. I’ve highlighted the clauses that are different.',
  'This employee document expires next month. I’ve created a reminder.',
  'You’ve received an invoice by email. I’ve downloaded it, categorised it and linked it to the supplier.',
] as const

function DyzackOneProduct() {
  return (
    <section id="one" className="bg-black py-28 md:py-36 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 55% 42% at 50% 22%, rgba(56,189,248,0.16) 0%, rgba(117,78,247,0.09) 45%, transparent 72%)',
        }}
      />
      <div className="max-w-6xl mx-auto px-6 relative">
        <div className="grid lg:grid-cols-[auto_1fr] gap-14 lg:gap-20 items-center">
          {/* icon, staged like the product line-up */}
          <Reveal className="flex justify-center">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              <div
                className="absolute -inset-10 rounded-full pointer-events-none"
                style={{
                  background: 'radial-gradient(circle, rgba(56,189,248,0.30) 0%, rgba(117,78,247,0.14) 50%, transparent 72%)',
                  filter: 'blur(18px)',
                }}
              />
              <Link to="/apps/dxkey" aria-label="Discover DxKey" className="relative block transition-transform duration-300 hover:scale-[1.04]">
                <img
                  src="/icons/safe.webp"
                  alt="DxKey"
                  className="w-44 h-44 md:w-60 md:h-60"
                />
              </Link>
            </motion.div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="text-[#18BBC2] text-sm font-semibold tracking-[0.3em] uppercase">Start here · DxKey — one of the eight</p>
            <h2 className="text-white text-5xl md:text-7xl font-semibold tracking-tighter mt-4 leading-[0.98]">
              It remembers, so you don’t have to.
              <br />
              <span className="bg-gradient-to-r from-[#18BBC2] to-[#006A70] bg-clip-text text-transparent">
                And tells you before something expires.
              </span>
            </h2>
            <p className="text-white/60 text-lg md:text-xl mt-7 leading-relaxed max-w-xl">
              One secure place for everything that matters. Upload documents or connect your email,
              and DxKey reads, organises, remembers and monitors your personal, family and business
              information — then reminds you and helps you act.
            </p>
            <p className="text-white/45 text-sm md:text-base mt-4 leading-relaxed max-w-xl">
              Everything is held behind bank-grade encryption, with a complete access log —
              one leaked password opens nothing.
            </p>

            {/* Marvin — the intelligent assistant */}
            <div className="mt-10 border-t border-white/10 pt-8 max-w-xl">
              <div className="flex items-center gap-4 md:gap-5">
                <img
                  src="/icons/marvin.png"
                  alt="Marvin, your intelligent assistant"
                  className="w-16 h-16 md:w-20 md:h-20 shrink-0"
                />
                <p className="text-2xl md:text-[28px] font-semibold tracking-tight leading-tight">
                  <span className="text-white">Marvin.</span>{' '}
                  <span className="text-[#64D2FF]">Your Intelligent Assistant.</span>
                </p>
              </div>
              <p className="mt-3 text-lg md:text-xl font-medium bg-gradient-to-r from-[#18BBC2] to-[#006A70] bg-clip-text text-transparent">
                For life, family and business.
              </p>
              <p className="text-white/60 text-base md:text-lg mt-6 leading-relaxed">
                Give Marvin anything — documents, emails, contracts, records, policies, bills,
                school information, property documents or business files.
              </p>
              <p className="text-white/85 text-base md:text-lg mt-5 font-medium leading-relaxed">
                Marvin reads it. Understands it. Organises it. Remembers it. Watches it.
              </p>
              <p className="text-white/60 text-base md:text-lg mt-5 leading-relaxed">
                He knows what you have, what it means, what is missing, what is due, what has
                changed and what needs your attention. He can find answers instantly, remind you
                before deadlines, surface important information and help you take action.
              </p>
            </div>

            <p className="mt-9 text-lg md:text-xl font-medium max-w-xl leading-snug">
              <span className="text-[#64D2FF]">One place for life.</span>
              <br />
              <span className="bg-gradient-to-r from-[#5D47ED] to-[#4330E6] bg-clip-text text-transparent">One place for business.</span>
              <br />
              <span className="text-white">One intelligent assistant.</span>
            </p>
          </Reveal>
        </div>

        {/* what it actually does — examples, not buzzwords */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-16">
          {ONE_EXAMPLES.map((t, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <div
                className="rounded-3xl p-6 h-full"
                style={{
                  background: 'linear-gradient(165deg, rgba(255,255,255,0.07), rgba(255,255,255,0.02))',
                  boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.09)',
                }}
              >
                <p className="text-[#64D2FF] text-[11px] font-semibold tracking-[0.2em] uppercase mb-3">DxKey noticed</p>
                <p className="text-white/80 text-[15px] leading-relaxed">“{t}”</p>
              </div>
            </Reveal>
          ))}
          <Reveal delay={0.36}>
            <div className="rounded-3xl p-6 h-full flex flex-col justify-center items-start bg-gradient-to-br from-[#5D47ED]/25 to-[#4330E6]/20" style={{ boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.12)' }}>
              <p className="text-white font-semibold text-lg tracking-tight">Not “AI-powered.”<br />Just handled.</p>
              <Link to="/contact" className="text-[#64D2FF] hover:underline text-sm font-medium mt-4 inline-flex items-center gap-1">
                See it on your own documents <ChevronRight size={15} />
              </Link>
            </div>
          </Reveal>
        </div>

        {/* the DxKey promise */}
        <Reveal className="text-center mt-20 md:mt-28">
          <p className="text-white text-4xl md:text-6xl font-semibold tracking-tighter leading-[1.04]">
            Your life doesn’t just get stored.
            <br />
            <span className="bg-gradient-to-r from-[#0B83FF] to-[#4330E6] bg-clip-text text-transparent">
              It gets understood.
            </span>
          </p>
        </Reveal>

        {/* bridge into the suite */}
        <Reveal className="mt-14 md:mt-16 flex flex-col items-center gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
            <Link
              to="/apps/dxkey"
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white transition-transform hover:scale-[1.03]"
              style={{ background: 'linear-gradient(135deg,#5D47ED,#4330E6)', boxShadow: '0 12px 32px rgba(93,71,237,0.35)' }}
            >
              Explore DxKey in depth <ChevronRight size={15} />
            </Link>
            <a
              href="#apps"
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white/75 border border-white/15 hover:border-white/30 hover:text-white transition-all"
            >
              See all eight apps
            </a>
          </div>
          <p className="text-white/40 text-sm">DxKey is one of the eight — every app is this deep.</p>
        </Reveal>
      </div>
    </section>
  )
}

function DyzackVoice() {
  const exchanges = [
    { caller: 'Can I move my appointment to Friday?', voice: 'Of course. Let me check the available times.' },
    { caller: 'I need to speak to someone about my invoice.', voice: 'Of course. I’ll take your details and make sure the right person receives your message.' },
    { caller: 'Do you have anything available this weekend?', voice: 'Let me check the available appointments for you.' },
  ]
  const abilities = [
    { icon: Clock, label: '24/7 answering' },
    { icon: AudioWaveform, label: 'Real-sounding voices' },
    { icon: MessageSquare, label: 'Captures every enquiry' },
    { icon: UserRound, label: 'Transfers when needed' },
  ]
  return (
    <section id="voice" className="bg-[#f5f5f7] py-28 md:py-36 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-[1fr_auto] gap-14 lg:gap-20 items-center">
          <Reveal delay={0.1} className="flex justify-center lg:order-2">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              <div
                className="absolute -inset-10 rounded-full pointer-events-none"
                style={{
                  background: 'radial-gradient(circle, rgba(117,78,247,0.22) 0%, rgba(14,165,233,0.14) 50%, transparent 72%)',
                  filter: 'blur(18px)',
                }}
              />
              <Link to="/voice" aria-label="Discover DxVoice" className="relative block transition-transform duration-300 hover:scale-[1.04]">
                <img
                  src="/icons/hello.webp"
                  alt="DxVoice"
                  className="w-44 h-44 md:w-60 md:h-60"
                />
              </Link>
            </motion.div>
          </Reveal>

          <Reveal className="lg:order-1">
            <p className="text-[#4330E6] text-sm font-semibold tracking-[0.3em] uppercase">Start here · DxVoice — one of the eight</p>
            <h2 className="text-[#1d1d1f] text-5xl md:text-7xl font-semibold tracking-tighter mt-4 leading-[0.98]">
              Every call answered.
              <br />
              <span className="bg-gradient-to-r from-[#4330E6] to-[#1C1275] bg-clip-text text-transparent">
                Every message captured.
              </span>
            </h2>
            <p className="text-[#6e6e73] text-lg md:text-xl mt-7 leading-relaxed max-w-xl">
              Your business can close. Your phones don’t have to. DxVoice listens, understands
              and responds with natural, human-like conversation — helping callers, capturing
              enquiries and handing over to a person the moment one is needed.
            </p>
            <div className="flex flex-wrap gap-2 mt-8 max-w-xl">
              {abilities.map((a) => (
                <span key={a.label} className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[13px] font-medium text-[#1d1d1f] shadow-[0_2px_10px_rgba(0,0,0,0.05)]">
                  {a.icon && <a.icon size={14} className="text-[#4330E6]" />}
                  {a.label}
                </span>
              ))}
            </div>
            <Link
              to="/voice"
              className="inline-flex items-center gap-1.5 mt-8 text-[#4330E6] hover:text-[#2A1C86] font-semibold text-[15px] transition-colors"
            >
              Discover DxVoice <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>

        {/* what a call feels like */}
        <Reveal className="mt-16 mb-6">
          <p className="text-[#6e6e73] text-[11px] font-semibold tracking-[0.25em] uppercase text-center">Real conversations. Professionally handled.</p>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-4">
          {exchanges.map((ex, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className="rounded-3xl bg-white p-6 h-full shadow-[0_6px_24px_rgba(0,0,0,0.06)]">
                <div className="flex flex-col gap-3">
                  <div className="self-start rounded-2xl rounded-tl-md bg-[#e9e9eb] px-4 py-2.5">
                    <p className="text-[#1d1d1f] text-[14px] leading-snug">“{ex.caller}”</p>
                  </div>
                  <div className="self-end rounded-2xl rounded-tr-md px-4 py-2.5" style={{ background: 'linear-gradient(135deg,#4330E6,#1C1275)' }}>
                    <p className="text-white text-[14px] leading-snug">“{ex.voice}”</p>
                  </div>
                </div>
                <p className="text-[#6e6e73] text-xs mt-4">Caller · then DxVoice</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="text-center mt-14">
          <p className="text-[#1d1d1f] text-3xl md:text-4xl font-semibold tracking-tighter">
            No “press 1.” No endless menus.{' '}
            <span className="bg-gradient-to-r from-[#4330E6] to-[#1C1275] bg-clip-text text-transparent">Just a conversation.</span>
          </p>
        </Reveal>

        {/* bridge into the suite */}
        <Reveal className="mt-12 flex flex-col items-center gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
            <Link
              to="/apps/dxvoice"
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white transition-transform hover:scale-[1.03]"
              style={{ background: 'linear-gradient(135deg,#4330E6,#1C1275)', boxShadow: '0 12px 32px rgba(67,48,230,0.35)' }}
            >
              Explore DxVoice in depth <ChevronRight size={15} />
            </Link>
            <a
              href="#apps"
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-[#6e6e73] border border-black/15 hover:border-black/30 hover:text-[#1d1d1f] transition-all"
            >
              See all eight apps
            </a>
          </div>
          <p className="text-[#86868b] text-sm">DxVoice is one of the eight — every app is this deep.</p>
        </Reveal>
      </div>
    </section>
  )
}

function TheEight() {
  const mainIds = ['dxlink', 'dxhr', 'dxtime', 'dxfinance', 'dxkey', 'dxvoice']
  const lowerIds = ['dxdocs', 'dxprop']
  const main = mainIds.map((id) => apps.find((a) => a.id === id)!)
  const lower = lowerIds.map((id) => apps.find((a) => a.id === id)!)
  return (
    <section id="apps" className="relative bg-[#060608] py-28 md:py-36 overflow-hidden">
      {/* ambient glow field — a whisper of light so the icons sit off flat black, nothing more */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(56,120,255,0.04) 0%, transparent 60%),' +
            'radial-gradient(ellipse 60% 45% at 15% 90%, rgba(120,80,255,0.03) 0%, transparent 65%),' +
            'radial-gradient(ellipse 60% 45% at 85% 90%, rgba(255,120,60,0.025) 0%, transparent 65%)',
        }}
      />
      <div className="relative max-w-6xl mx-auto px-6">
        <Reveal className="text-center mb-20">
          <p className="text-white/40 text-sm font-semibold tracking-[0.25em] uppercase">Meet the eight</p>
          <h2 className="text-white text-5xl md:text-7xl font-semibold tracking-tighter mt-4">
            Eight apps.
            <br />
            One way of working.
          </h2>
          <p className="text-white/50 text-lg mt-6 max-w-2xl mx-auto">
            Each one complete on its own. Together, the Dyzack Suite.
          </p>
        </Reveal>
        <FilmShowcase />
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-16">
          {main.map((a, i) => (
            <Reveal key={a.id} delay={(i % 3) * 0.1}>
              <Link to={`/apps/${a.id}`} className="group flex flex-col items-center text-center">
                <div className="transition-transform duration-500 group-hover:-translate-y-3 group-hover:scale-[1.03]">
                  <DeviceShot icon={a.icon} colors={a.colors} size={140} delay={i * 0.06} />
                </div>
                <h3 className="text-white text-2xl font-bold tracking-tight mt-8">{a.name}</h3>
                <p className="text-white/75 text-[15px] leading-snug mt-1.5 max-w-[15rem] text-balance">{a.domain}</p>
                <span className="text-[#0B83FF] text-sm mt-4 flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  Explore <ChevronRight size={15} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        {/* the two specialist apps — same depth, sharper focus */}
        <Reveal className="mt-20">
          <p className="text-white/40 text-xs font-semibold tracking-[0.25em] uppercase text-center mb-10">
            More from Dyzack
          </p>
          <div className="grid grid-cols-2 gap-x-6 gap-y-12 max-w-2xl mx-auto">
            {lower.map((a, i) => (
              <Reveal key={a.id} delay={i * 0.1}>
                <Link to={`/apps/${a.id}`} className="group flex flex-col items-center text-center">
                  <div className="transition-transform duration-500 group-hover:-translate-y-2 group-hover:scale-[1.03]">
                    <DeviceShot icon={a.icon} colors={a.colors} size={110} delay={i * 0.06} />
                  </div>
                  <h3 className="text-white text-xl font-bold tracking-tight mt-6">{a.name}</h3>
                  <p className="text-white/75 text-sm leading-snug mt-1.5 max-w-[14rem] text-balance">{a.domain}</p>
                  <span className="text-[#0B83FF] text-sm mt-3 flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    Explore <ChevronRight size={15} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Reveal>

        {/* proof the spotlight belongs to every app — rotating in-depth strip */}
        <Reveal className="mt-24">
          <InDepthSpotlight />
        </Reveal>
      </div>
    </section>
  )
}

/**
 * FilmShowcase — one shared stage for the product films.
 * Only the selected film is ever mounted, so eight videos can never load or
 * play at once; ProductFilm itself handles lazy loading and off-screen pause.
 */

function FilmShowcase() {
  const withFilms = apps
  const [activeId, setActiveId] = useState(withFilms[0]?.id ?? '')
  const active = withFilms.find((a) => a.id === activeId) ?? withFilms[0]
  if (!active) return null
  const [c1, c2] = active.colors

  return (
    <Reveal className="mb-24">
      {/* selector — compact icon rail, the grid below stays the detailed index */}
      <div className="flex flex-wrap items-end justify-center gap-x-5 gap-y-6 md:gap-x-8 mb-10">
        {withFilms.map((a) => {
          const selected = a.id === active.id
          return (
            <button
              key={a.id}
              onClick={() => setActiveId(a.id)}
              aria-pressed={selected}
              aria-label={`Play the ${a.name} film`}
              className="group flex flex-col items-center gap-2.5 outline-none"
            >
              <span
                className={`transition-all duration-300 ${
                  selected ? 'scale-105 opacity-100' : 'opacity-45 hover:opacity-80 group-focus-visible:opacity-80'
                }`}
              >
                <DeviceShot icon={a.icon} colors={a.colors} size={56} delay={0} />
              </span>
              <span
                className={`text-[11px] font-semibold tracking-wide transition-colors duration-300 ${
                  selected ? 'text-white' : 'text-white/35 group-hover:text-white/60'
                }`}
              >
                {a.name}
              </span>
              <span
                className="h-0.5 w-8 rounded-full transition-all duration-300"
                style={{
                  background: selected ? `linear-gradient(90deg, ${a.colors[0]}, ${a.colors[1]})` : 'transparent',
                }}
              />
            </button>
          )
        })}
      </div>

      {/* the stage — the film's final brand frame as a still. Premium and
          instant: no video, nothing loading, nothing to wait for. */}
      <div className="max-w-4xl mx-auto">
        <div className="relative aspect-video">
          <AnimatePresence initial={false}>
            <motion.div
              key={active.id}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
            >
              <img
                src={`/films/${active.icon}.jpg`}
                alt={`${active.name} end frame`}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex flex-col items-center text-center mt-8 min-h-[11rem]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.id}
              className="flex flex-col items-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: 'easeInOut' }}
            >
              <h3 className="text-white text-2xl font-bold tracking-tight">{active.name}</h3>
              <p className="text-white/60 text-[15px] mt-1.5 max-w-md text-balance">{active.domain}</p>
              <p className="text-white/40 text-sm mt-3 max-w-lg text-balance leading-relaxed">{active.filmCaption}</p>
              <Link
                to={`/apps/${active.id}`}
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold transition-opacity hover:opacity-80"
                style={{ color: c1 === c2 ? '#0B83FF' : c1 }}
              >
                Explore {active.name} <ChevronRight size={15} />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Reveal>
  )
}

function InDepthSpotlight() {
  const spotlight = apps.find((a) => a.id === 'dxfinance')!
  const [c1, c2] = spotlight.colors
  return (
    <div
      className="rounded-[32px] overflow-hidden"
      style={{
        background: 'linear-gradient(150deg, #101012 0%, #0a0a0c 100%)',
        boxShadow: `inset 0 0 0 1px rgba(255,255,255,0.08), 0 40px 90px rgba(0,0,0,0.35)`,
      }}
    >
      <div className="grid lg:grid-cols-2 items-center">
        {/* copy side */}
        <div className="p-8 md:p-12">
          <p className="text-xs font-semibold tracking-[0.28em] uppercase" style={{ color: c2 }}>
            In depth · {spotlight.name}
          </p>
          <h3 className="text-white text-3xl md:text-4xl font-semibold tracking-tighter mt-4 leading-tight">
            {spotlight.heroLine}
          </h3>
          <p className="text-white/55 text-base md:text-lg mt-5 leading-relaxed max-w-md">
            {spotlight.impact.length > 180 ? spotlight.impact.slice(0, 177).trimEnd() + '…' : spotlight.impact}
          </p>
          <ul className="mt-6 space-y-2.5">
            {spotlight.outcomes.slice(0, 3).map((o) => (
              <li key={o} className="flex items-start gap-2.5 text-white/75 text-[14.5px] leading-snug">
                <span className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }} />
                {o}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-4 mt-8">
            <Link
              to={`/apps/${spotlight.id}`}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.03]"
              style={{ background: `linear-gradient(135deg, ${c1}, ${c2})`, boxShadow: `0 12px 30px ${c1}44` }}
            >
              Explore {spotlight.name} <ChevronRight size={15} />
            </Link>
            <span className="text-white/35 text-sm">A different app takes this stage — the depth is the same across all eight.</span>
          </div>
        </div>
        {/* evidence side */}
        <div className="relative p-6 md:p-10">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: `radial-gradient(ellipse 65% 60% at 50% 50%, ${c1}1f 0%, transparent 72%)` }}
          />
          <Link to={`/apps/${spotlight.id}`} className="relative block group">
            <div
              className="rounded-2xl overflow-hidden transition-transform duration-500 group-hover:scale-[1.02]"
              style={{ boxShadow: `0 30px 70px rgba(0,0,0,0.5), 0 0 0 1px ${c2}2e, 0 0 50px ${c1}1e` }}
            >
              <img
                src={`/evidence/${spotlight.icon}.png`}
                alt={`${spotlight.name} in action`}
                loading="lazy"
                className="w-full block"
              />
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}

function BigQuote({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <section className="bg-black py-32 md:py-44">
      <Reveal className="max-w-5xl mx-auto px-6 text-center">
        <p className="text-white font-semibold tracking-tighter leading-[1.05] text-4xl md:text-6xl lg:text-7xl">
          {children}
        </p>
        {sub && <p className="text-white/40 text-base md:text-lg mt-8 tracking-wide">{sub}</p>}
      </Reveal>
    </section>
  )
}

const FEED = [
  { time: '8:47', text: 'Your insurance renewal arrived overnight. It’s £165 more than last year — DxKey has already drafted the comparison.', app: 'dxkey' },
  { time: '9:04', text: 'Amara clocks in. Payroll already knows.', app: 'dxtime' },
  { time: '9:31', text: 'A tenant reports a leak in Flat 4. DxVoice took the call, assigned it, scheduled it — and the tenant’s been told.', app: 'dxvoice' },
  { time: '10:12', text: 'Your VAT return is drafted. You just approve it.', app: 'dxfinance' },
  { time: '11:05', text: 'Contracts signed. Filed. Compliant — without you touching a thing.', app: 'dxdocs' },
  { time: '13:40', text: 'Three new starters onboarded. Records, leave and kit — done.', app: 'dxhr' },
  { time: '15:22', text: 'Rent’s in across the portfolio. Reconciled before you looked.', app: 'dxkey' },
  { time: '16:20', text: 'A supplier changed their bank details. DxKey flagged it — nothing will be paid until you confirm.', app: 'dxkey' },
  { time: '16:47', text: 'A tenant called about a leak. DxVoice answered, logged it, booked the plumber for the morning.', app: 'dxvoice' },
  { time: '17:58', text: 'The whole company, one conversation. Nothing lost in email.', app: 'dxlink' },
] as const

function Ecosystem() {
  const doubled = [...FEED, ...FEED]
  return (
    <section id="ecosystem" className="bg-[#f5f5f7] py-28 md:py-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-[1fr_auto_auto] gap-12 lg:gap-10 items-center">
          <Reveal className="text-center lg:text-left">
            <p className="text-[#0071e3] text-sm font-semibold tracking-[0.25em] uppercase">While you run the business</p>
            <h2 className="text-[#1d1d1f] text-5xl md:text-6xl font-semibold tracking-tighter mt-4 leading-[0.98]">
              Dyzack is
              <br />
              already working.
            </h2>
            <p className="text-[#6e6e73] text-lg md:text-xl mt-8 leading-relaxed max-w-md mx-auto lg:mx-0">
              Not eight tools to learn. One quiet system that clocks people in, chases rent,
              drafts your returns and answers your tenants — before you've had your coffee.
            </p>
            <p className="text-[#1d1d1f] text-lg md:text-xl mt-6 font-medium max-w-md mx-auto lg:mx-0">
              While you get on with life and business, Dyzack is already working.
            </p>
          </Reveal>

          {/* the business, running itself */}
          <Reveal delay={0.15} className="lg:w-[400px] xl:w-[440px]">
            <div className="relative rounded-[32px] bg-[#1d1d1f] p-7 md:p-9 overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.18)]">
              <div className="flex items-center justify-between mb-6">
                <p className="text-white/50 text-xs font-semibold tracking-[0.25em] uppercase">Your business, today</p>
                <span className="flex items-center gap-2 text-[#30D158] text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-[#30D158] animate-pulse" />
                  Live
                </span>
              </div>
              <div className="relative h-[380px] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_8%,black_92%,transparent)]">
                <motion.div
                  className="flex flex-col gap-3"
                  animate={{ y: ['0%', '-50%'] }}
                  transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
                >
                  {doubled.map((e, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-4 rounded-2xl bg-white/[0.05] px-5 py-4 border border-white/[0.06]"
                    >
                      <span className="text-[#64D2FF] text-[13px] font-semibold tabular-nums shrink-0 mt-0.5">{e.time}</span>
                      <p className="text-white/85 text-[15px] leading-snug">{e.text}</p>
                    </div>
                  ))}
                </motion.div>
              </div>
              <p className="text-white/35 text-[13px] mt-6 text-center">
                Every one of these is Dyzack. None of them needed you.
              </p>
            </div>
          </Reveal>

          {/* full orbit wheel */}
          <Reveal delay={0.3}>
            <div className="relative w-[300px] h-[300px] lg:w-[340px] lg:h-[340px] mx-auto">
              {[0, 1].map((r) => (
                <div
                  key={r}
                  className="absolute rounded-full border border-[#1d1d1f]/10"
                  style={{ inset: r === 0 ? '12%' : '0%' }}
                />
              ))}
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="absolute w-28 h-28 lg:w-36 lg:h-36 rounded-full pointer-events-none"
                  style={{
                    background: 'radial-gradient(circle, rgba(59,130,246,0.28) 0%, rgba(168,85,247,0.14) 45%, transparent 70%)',
                    filter: 'blur(16px)',
                  }}
                />
                <img
                  src="/dx-neon.png"
                  alt="Dyzack"
                  className="relative w-24 h-24 lg:w-32 lg:h-32 rounded-[26%] object-cover"
                  style={{ boxShadow: '0 18px 44px rgba(0,0,0,0.3), 0 0 46px rgba(99,102,241,0.42)' }}
                />
              </div>
              <motion.div
                className="absolute inset-0"
                animate={{ rotate: 360 }}
                transition={{ duration: 55, repeat: Infinity, ease: 'linear' }}
              >
                {apps.map((a, i) => {
                  const angle = (i / apps.length) * 2 * Math.PI
                  const x = 50 + 44 * Math.cos(angle)
                  const y = 50 + 44 * Math.sin(angle)
                  return (
                    <div
                      key={a.id}
                      className="absolute"
                      style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%,-50%)' }}
                    >
                      <motion.div
                        animate={{ rotate: -360 }}
                        transition={{ duration: 55, repeat: Infinity, ease: 'linear' }}
                      >
                        <Link to={`/apps/${a.id}`} className="block transition-transform hover:scale-125">
                          <AppIcon icon={a.icon} colors={a.colors} size={46} />
                        </Link>
                      </motion.div>
                    </div>
                  )
                })}
              </motion.div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function HowItConnects() {
  const layers = [
    { icon: '/icons/safe.webp', name: 'DxKey', does: 'The intelligence that runs your admin', tint: 'rgba(56,189,248,0.20)' },
    { icon: null, name: 'The Eight Apps', does: 'Eight specialist command centres — DxVoice answers, DxKey understands, the apps run the work', tint: 'rgba(39,205,90,0.14)' },
  ]
  return (
    <section className="bg-black py-28 md:py-36 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 50% 45% at 50% 45%, rgba(10,132,255,0.07) 0%, transparent 70%)' }}
      />
      <div className="max-w-3xl mx-auto px-6 relative">
        <Reveal className="text-center mb-14">
          <p className="text-[#0A84FF] text-sm font-semibold tracking-[0.25em] uppercase">How it connects</p>
          <h2 className="text-white text-4xl md:text-6xl font-semibold tracking-tighter mt-4">
            One ecosystem.
            <br />
            Two ways it works for you.
          </h2>
        </Reveal>
        <div className="flex flex-col items-center gap-0">
          {layers.map((l, i) => (
            <Reveal key={l.name} delay={i * 0.1} className="w-full">
              <div
                className="rounded-3xl p-6 md:p-7 flex items-center gap-5 w-full"
                style={{ background: `linear-gradient(165deg, ${l.tint}, rgba(255,255,255,0.02))`, boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.10)' }}
              >
                {l.icon ? (
                  <img src={l.icon} alt={l.name} className="w-14 h-14 shrink-0" />
                ) : (
                  <div className="w-14 h-14 shrink-0 grid grid-cols-2 gap-1 p-1 rounded-2xl bg-white/[0.05]">
                    {apps.slice(0, 4).map((a) => (
                      <AppIcon key={a.id} icon={a.icon} size={22} className="!drop-shadow-none" />
                    ))}
                  </div>
                )}
                <div>
                  <p className="text-white text-lg font-semibold tracking-tight">{l.name}</p>
                  <p className="text-white/50 text-sm mt-0.5">{l.does}</p>
                </div>
              </div>
              {i < layers.length - 1 && (
                <div className="flex justify-center py-1">
                  <div className="w-px h-6 bg-gradient-to-b from-white/25 to-white/10" />
                </div>
              )}
            </Reveal>
          ))}
        </div>
        <Reveal className="text-center mt-10">
          <p className="text-white/45 text-base md:text-lg">
            All three connected through <span className="text-white font-medium">one Dyzack ecosystem</span> — one sign-in, one memory, one bill.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

function TrustSection() {
  const items = [
    { title: 'Encrypted, end to end', body: 'Your data is encrypted in transit and at rest — the same standard your bank uses.' },
    { title: 'You set the permissions', body: 'Decide exactly what Dyzack can see and do. Change your mind anytime.' },
    { title: 'Human approval on what matters', body: 'Payments, contracts and anything irreversible wait for your say-so. Always.' },
    { title: 'A full audit trail', body: 'Every action Dyzack takes is logged — what, when, and why. You can review all of it.' },
    { title: 'Your data, kept separate', body: 'Your information is never mixed, shared or used to train anything for anyone else.' },
    { title: 'UK & EU hosted, UK GDPR', body: 'Hosted in UK and EU data centres. Export everything anytime; deleted when you leave.' },
  ]
  return (
    <section className="bg-[#f5f5f7] py-28 md:py-36">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="text-center mb-16">
          <p className="text-[#6e6e73] text-sm font-semibold tracking-[0.25em] uppercase">Security & trust</p>
          <h2 className="text-[#1d1d1f] text-4xl md:text-6xl font-semibold tracking-tighter mt-4">
            Powerful because it’s careful.
          </h2>
          <p className="text-[#6e6e73] text-lg mt-6 max-w-2xl mx-auto leading-relaxed">
            An assistant that reads your documents and answers your phone has to earn it.
            Here’s exactly how yours is protected — in plain English.
          </p>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((t, i) => (
            <Reveal key={t.title} delay={(i % 3) * 0.07}>
              <div className="rounded-[28px] bg-white p-8 h-full shadow-[0_4px_24px_rgba(0,0,0,0.05)]">
                <h3 className="text-[#1d1d1f] text-xl font-semibold tracking-tight">{t.title}</h3>
                <p className="text-[#6e6e73] mt-3 leading-relaxed text-[15px]">{t.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="text-center mt-12">
          <Link to="/privacy" className="text-[#0071e3] hover:underline text-sm font-medium inline-flex items-center gap-1">
            Read the full privacy policy <ChevronRight size={15} />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

function DyzackSuite() {
  const { currency, symbol } = useCurrency()
  return (
    <section id="suite" className="bg-black py-28 md:py-36 scroll-mt-14">
      <div className="max-w-4xl mx-auto px-6">
        <Reveal>
          <div
            className="rounded-[40px] p-10 md:p-16 text-center relative overflow-hidden"
            style={{
              background: 'linear-gradient(160deg, rgba(10,132,255,0.16) 0%, rgba(191,90,242,0.14) 45%, rgba(255,55,95,0.12) 100%)',
              boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.12)',
            }}
          >
            <p className="text-sm font-semibold tracking-[0.3em] uppercase text-white/60">{bundle.name}</p>
            <h2 className="text-white text-4xl md:text-6xl font-semibold tracking-tighter mt-5 leading-tight">
              {bundle.line}
            </h2>
            <div className="mt-10 max-w-md mx-auto space-y-2.5 text-left">
              {bundle.bands.map((b) => (
                <div
                  key={b.people}
                  className={`flex items-baseline justify-between gap-4 rounded-2xl px-5 py-3 ${b.featured ? 'bg-white/[0.12]' : 'bg-white/[0.05]'}`}
                  style={{ boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.10)' }}
                >
                  <span className="text-white/70 text-sm font-medium">{b.people}</span>
                  {b.label ? (
                    <span className="text-white text-sm font-semibold">{b.label}</span>
                  ) : (
                    <span className="text-white text-xl font-semibold tracking-tight whitespace-nowrap">
                      {symbol}{currency === 'GBP' ? b.gbp : b.usd}<span className="text-white/45 text-sm font-normal">/mo</span>
                    </span>
                  )}
                </div>
              ))}
            </div>
            <p className="text-white/40 text-xs mt-4">{bundle.priceNote}</p>
            <p className="text-[#30D158] text-xs font-semibold tracking-[0.2em] uppercase mt-4">Founding Customer pricing — fixed for your first 12 months</p>
            <p className="text-white/50 mt-3 text-sm">{bundle.savings}</p>
            <div className="flex justify-center gap-2.5 mt-10 flex-wrap">
              {apps.map((a) => (
                <AppIcon key={a.id} icon={a.icon} colors={a.colors} size={44} />
              ))}
            </div>
            <Link
              to="/contact"
              className="mt-10 inline-block bg-white text-black font-semibold rounded-full px-9 py-3.5 text-sm hover:bg-white/85 transition-colors"
            >
              Get Dyzack Suite
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Integrations() {
  const tools = [
    { name: 'Google Workspace', logo: '/logos/google-workspace.png', does: 'Email, Drive, Docs, Calendar', wide: true },
    { name: 'Microsoft 365', logo: '/logos/microsoft-365.png', does: 'Email, Teams, SharePoint', wide: true },
    { name: 'Outlook', logo: '/logos/outlook.png', does: 'Email & Calendar' },
    { name: 'Slack', logo: '/logos/slack.png', does: 'Messages & Collaboration' },
    { name: 'Xero', logo: '/logos/xero.png', does: 'Accounting & Finance' },
    { name: 'Stripe', logo: '/logos/stripe.png', does: 'Payments & Subscriptions', wide: true },
    { name: 'HubSpot', logo: '/logos/hubspot.png', does: 'CRM & Marketing', wide: true },
    { name: 'Salesforce', logo: '/logos/salesforce.png', does: 'Customers & Sales', wide: true },
  ]
  return (
    <section className="bg-[#f5f5f7] py-28 md:py-36">
      <div className="max-w-5xl mx-auto px-6">
        <Reveal className="text-center mb-6">
          <p className="text-[#0071e3] text-sm font-semibold tracking-[0.25em] uppercase">Integrations</p>
          <h2 className="text-[#1d1d1f] text-4xl md:text-6xl font-semibold tracking-tighter mt-4">
            Works with the tools
            <br />
            you already use.
          </h2>
          <p className="text-[#6e6e73] text-lg md:text-xl mt-6 max-w-2xl mx-auto leading-relaxed">
            Keep them. Dyzack is designed to work around your business — not make your
            business work around software. From day one it connects with the services
            you already rely on, so nothing you trust has to change.
          </p>
        </Reveal>

        {/* hub: Dyzack sits across the tools, not beside them */}
        <Reveal delay={0.1}>
          <div className="flex flex-col items-center mt-14">
            <div className="rounded-3xl bg-white px-8 py-5 text-center shadow-[0_18px_50px_rgba(0,0,0,0.10)]">
              <div className="flex items-center justify-center gap-2.5">
                <img src="/logos/dyzack-mark.png" alt="" className="h-7 w-auto" />
                <span className="text-[#1d1d1f] text-2xl font-semibold tracking-tight">Dyzack</span>
              </div>
              <p className="text-[#6e6e73] text-xs mt-1.5">Your business, in one place</p>
            </div>
            <div className="w-px h-8 bg-gradient-to-b from-black/25 to-black/5" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full">
              {tools.map((t, i) => (
                <Reveal key={t.name} delay={0.05 * i}>
                  <div className="rounded-2xl bg-white px-5 py-5 flex flex-col items-center justify-center text-center h-full min-h-[104px] shadow-[0_6px_24px_rgba(0,0,0,0.05)] border border-black/[0.04]">
                    <img
                      src={t.logo}
                      alt={t.name}
                      loading="lazy"
                      className={`w-auto object-contain ${t.wide ? 'h-7 md:h-8 max-w-[150px]' : 'h-10 md:h-11 max-w-[110px]'}`}
                    />
                    <p className="text-[#86868b] text-[12px] mt-2.5 leading-snug">{t.does}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="text-[#86868b] text-sm mt-6">+ many more</p>
          </div>
        </Reveal>

        <Reveal className="text-center mt-14">
          <p className="text-[#1d1d1f] text-xl md:text-2xl font-semibold tracking-tight">
            Your tools. Your data. One simpler way to work.
          </p>
          {/* honest framing: connections are part of the launch, not live today */}
          <p className="text-[#86868b] text-sm mt-4 max-w-lg mx-auto leading-relaxed">
            Every connection above is being built and tested as part of the Dyzack launch —
            we show you where Dyzack is going, not partnerships that don't exist yet.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

function OldWayVsDyzack() {
  const { currency, symbol } = useCurrency()
  const oldWay = [
    ['Team chat', 'Typical team-messaging platform', '£7', '/user'],
    ['HR platform', 'Typical HR software', '£8', '/user'],
    ['Rotas & time', 'Typical rota software', '£6', '/user'],
    ['Documents & e-sign', 'Typical e-signature platform', '£32', '/user'],
    ['Call answering', 'Typical answering service', '£1', '/min'],
    ['Maintenance', 'Typical maintenance platform', '£16', '/user'],
  ]
  return (
    <section className="bg-black py-28 md:py-36 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 55% 45% at 50% 40%, rgba(10,132,255,0.08) 0%, transparent 70%)' }}
      />
      <div className="max-w-5xl mx-auto px-6 relative">
        <Reveal className="text-center mb-14">
          <p className="text-[#0A84FF] text-sm font-semibold tracking-[0.25em] uppercase">The maths</p>
          <h2 className="text-white text-5xl md:text-7xl font-semibold tracking-tighter mt-4 leading-[0.98]">
            The old way.
            <br />
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: 'linear-gradient(90deg,#64D2FF,#BF5AF2)' }}
            >
              The Dyzack way.
            </span>
          </h2>
          <p className="text-white/50 text-lg md:text-xl mt-6 max-w-2xl mx-auto leading-relaxed">
            Everyone else sells you a tool. Dyzack replaces your entire software stack.
          </p>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-5 md:gap-6">
          <Reveal>
            <div
              className="rounded-[32px] p-8 md:p-10 h-full"
              style={{ background: 'linear-gradient(165deg, rgba(255,255,255,0.05), rgba(255,255,255,0.015))', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.08)' }}
            >
              <p className="text-white/40 text-sm font-semibold tracking-[0.2em] uppercase">The old way</p>
              <div className="mt-6 space-y-3.5">
                {oldWay.map(([need, vendor, price, suffix]) => (
                  <div key={need} className="flex items-baseline justify-between gap-3 border-b border-white/[0.06] pb-3.5">
                    <div>
                      <p className="text-white/70 text-sm font-medium">{need}</p>
                      <p className="text-white/35 text-xs mt-0.5">{vendor}</p>
                    </div>
                    <p className="text-white/60 text-sm font-semibold whitespace-nowrap">{price}<span className="text-white/30 font-normal">{suffix}</span></p>
                  </div>
                ))}
              </div>
              <div className="flex items-baseline justify-between mt-6">
                <p className="text-white/70 font-semibold">Six vendors. Six bills.</p>
                <p className="text-white text-2xl font-semibold tracking-tight">~£75<span className="text-white/40 text-sm font-normal">/user/mo</span></p>
              </div>
              <p className="text-white/35 text-sm mt-3 leading-relaxed">
                …and that still buys zero accounting, zero property management, zero payroll — and none of it talks to each other.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div
              className="rounded-[32px] p-8 md:p-10 h-full flex flex-col"
              style={{
                background: 'linear-gradient(160deg, rgba(10,132,255,0.18) 0%, rgba(191,90,242,0.15) 55%, rgba(255,55,95,0.10) 100%)',
                boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.14), 0 40px 100px -40px rgba(10,132,255,0.35)',
              }}
            >
              <p className="text-white/60 text-sm font-semibold tracking-[0.2em] uppercase">The Dyzack way</p>
              <p className="text-white text-2xl md:text-3xl font-semibold tracking-tight mt-6 leading-snug">
                All eight apps. One ecosystem. One bill.
              </p>
              <div className="flex items-baseline gap-2 mt-6">
                <span className="text-white/50 text-lg self-center">from</span>
                <span className="text-white text-6xl md:text-7xl font-semibold tracking-tighter">{symbol}{currency === 'GBP' ? '395' : '495'}</span>
                <span className="text-white/50 text-lg">/org/mo</span>
              </div>
              <p className="text-white/60 text-sm mt-3">Around 40% less than buying our own apps apart — per organisation, every person included.</p>
              <ul className="mt-7 space-y-3 text-sm text-white/75">
                {[
                  'Communication, HR, rotas, documents, security, property, maintenance and finance — connected by design',
                  'Zero seams: a rota talks to payroll, a repair talks to the ledger',
                ].map((t) => (
                  <li key={t} className="flex gap-2.5 leading-relaxed">
                    <span className="text-[#30D158] mt-0.5 shrink-0">✓</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <div className="rounded-2xl bg-black/30 px-5 py-4" style={{ boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.12)' }}>
                  <p className="text-white text-sm font-semibold">Launch offer.</p>
                  <p className="text-white/60 text-sm mt-1 leading-relaxed">
                    Subscribe annually and your first year is 30% less — with complimentary implementation and priority scheduling. Available for a limited period.
                  </p>
                  <p className="text-white text-sm font-semibold mt-4">DxTransition.</p>
                  <p className="text-white/60 text-sm mt-1 leading-relaxed">
                    Your people, your records, your history — moved into Dyzack with care, checked with you at every step. From £495 per application, quoted after we understand your data.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
        <Reveal className="text-center mt-10">
          <p className="text-white/30 text-xs">
            Old-way prices: typical published rates, per user per month, before each vendor's add-ons and transaction fees.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

function BuiltForWhatsNext() {
  const less = ['Manual input', 'Switching between systems', 'Chasing', 'To remember']
  const more = ['Intelligence', 'Automation', 'Visibility', 'Control']
  return (
    <section className="bg-black py-28 md:py-40 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 55% 50% at 50% 42%, rgba(10,132,255,0.06) 0%, transparent 70%)' }}
      />
      <div className="max-w-4xl mx-auto px-6 relative">
        <Reveal className="text-center">
          <p className="text-[#0A84FF] text-sm font-semibold tracking-[0.25em] uppercase">Built for what comes next</p>
          <h2 className="text-white text-4xl md:text-6xl font-semibold tracking-tighter mt-5 leading-[1.08]">
            Built for now.
            <br />
            Ready for what’s next.
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="mt-16 md:mt-20">
          <div className="grid md:grid-cols-2 gap-4 md:gap-6 max-w-3xl mx-auto">
            <div className="rounded-3xl border border-white/[0.08] bg-white/[0.02] p-7 md:p-8">
              <p className="text-white/40 text-xs font-semibold tracking-[0.25em] uppercase">Less</p>
              <div className="mt-4 flex flex-col gap-2.5">
                {less.map((l) => (
                  <p key={l} className="text-white/55 text-lg md:text-xl font-medium tracking-tight">{l}</p>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-white/[0.12] bg-white/[0.05] p-7 md:p-8">
              <p className="text-[#0A84FF] text-xs font-semibold tracking-[0.25em] uppercase">More</p>
              <div className="mt-4 flex flex-col gap-2.5">
                {more.map((m) => (
                  <p key={m} className="text-white text-lg md:text-xl font-medium tracking-tight">{m}</p>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.15} className="text-center mt-14 md:mt-16">
          <p className="text-white/55 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            Dyzack doesn’t just store information. It helps you understand it, organise it, act on it — and keeps evolving as the way you work changes. So you can move forward with confidence, knowing your systems move with you.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

function Closing() {
  return (
    <section className="bg-black pt-8 pb-32">
      <BigQuote sub="— The founding note of Dyzack">
        We didn't build eight apps.
        <br />
        We built one instinct —
        <br />
        <span
          className="bg-clip-text text-transparent"
          style={{ backgroundImage: 'linear-gradient(90deg,#64D2FF,#BF5AF2)' }}
        >
          and gave it eight ways to reach you.
        </span>
      </BigQuote>
      <Reveal className="text-center">
        <Link
          to="/apps/dxhr"
          className="inline-flex items-center gap-2 text-[#0A84FF] hover:underline text-lg font-medium"
        >
          Begin with DxHR <ArrowRight size={18} />
        </Link>
      </Reveal>
    </section>
  )
}

function WeListen() {
  return (
    <section id="we-listen" className="bg-black py-28 md:py-36 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 45% at 50% 30%, rgba(10,132,255,0.10) 0%, transparent 70%)',
        }}
      />
      <div className="max-w-4xl mx-auto px-6 relative text-center">
        <Reveal>
          <p className="text-[#0A84FF] text-sm font-semibold tracking-[0.25em] uppercase">
            The Dyzack philosophy
          </p>
          <h2 className="text-white text-5xl md:text-7xl font-semibold tracking-tighter mt-4 leading-[0.98]">
            We listen.
          </h2>
          <p className="text-white/85 text-xl md:text-2xl mt-8 leading-relaxed font-medium">
            The best technology starts with understanding people.
          </p>
          <p className="text-white/60 text-lg md:text-xl mt-6 max-w-2xl mx-auto leading-relaxed">
            Our customers' experiences help shape Dyzack — influencing how we simplify, refine and
            develop the platform around the way people actually work.
          </p>
          <p className="text-white/60 text-lg md:text-xl mt-5 max-w-2xl mx-auto leading-relaxed">
            That means simpler systems, greater efficiency, more included within each application
            and better value.
          </p>
        </Reveal>
        <Reveal delay={0.12} className="mt-16 md:mt-20">
          <p className="text-3xl md:text-5xl font-semibold tracking-tight leading-tight">
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: 'linear-gradient(90deg,#64D2FF,#BF5AF2)' }}
            >
              Fewer subscriptions.
              <br />
              More included. Greater value.
            </span>
          </p>
          <p className="text-white/75 text-lg md:text-xl mt-8 font-medium">
            Choose what you need. Get more from it. Keep things simple.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <div className="bg-black antialiased">
      <Nav />
      <Hero />
      <DyzackOneProduct />
      <DyzackVoice />
      <TheEight />
      <Ecosystem />
      <HowItConnects />
      <Integrations />
      <OldWayVsDyzack />
      <DyzackSuite />
      <TrustSection />
      <BuiltForWhatsNext />
      <BigQuote sub="— The Dyzack principle of invisibility">
        The most powerful technology
        <br />
        is the kind you never notice.
      </BigQuote>
      <WeListen />
      <Closing />
      <Footer />
    </div>
  )
}
