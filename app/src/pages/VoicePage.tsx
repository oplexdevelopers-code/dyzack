import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router'
import { ArrowRight, ChevronRight } from 'lucide-react'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Reveal from '@/components/Reveal'
import ProductLegalLinks from '@/components/ProductLegalLinks'

const C1 = '#174FC4'
const C2 = '#051641'

const EXCHANGES = [
  { caller: 'Can I move my appointment to Friday?', voice: 'Of course. Let me check the available times.' },
  { caller: 'I need to speak to someone about my invoice.', voice: 'Of course. I’ll take your details and make sure the right person receives your message.' },
  { caller: 'Do you have anything available this weekend?', voice: 'Let me check the available appointments for you.' },
]

const CAPABILITIES = [
  'Answers 24/7 — even when your team is busy, closed or unavailable',
  'Natural conversations — no robotic menus',
  'Understands enquiries — answers approved questions using your business information',
  'Captures the detail — messages and clear call summaries',
  'Books appointments — checks availability and captures booking information',
  'Handles concerns — gathers the relevant facts and routes them correctly',
  'Guides & reassures — without pretending to be human',
  'Knows when to escalate — to the right person, at the right moment',
  'Keeps you informed — what happened and what needs doing next',
]

const WINS = [
  { title: 'More answered calls.', body: 'Because the phone no longer depends on someone being free.' },
  { title: 'More captured opportunities.', body: 'Because every enquiry is recorded with the details your team needs.' },
  { title: 'Better customer experience.', body: 'Because every caller gets an immediate, professional response.' },
  { title: 'Less pressure on staff.', body: 'Because routine calls handle themselves.' },
  { title: 'Consistent representation.', body: 'Because the hundredth caller of the day gets the same warmth as the first.' },
  { title: '24/7 availability.', body: 'Because your telephone presence is no longer tied to office hours.' },
]

const INDUSTRIES = [
  'Professional services', 'Property businesses', 'Care & support services', 'Clinics',
  'Salons', 'Trades', 'Hospitality', 'Recruitment', 'Service businesses', 'Growing companies',
]

function Hero() {
  return (
    <section className="relative bg-black pt-36 pb-20 md:pt-44 md:pb-24 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: `radial-gradient(ellipse 70% 50% at 50% 0%, ${C1}26 0%, transparent 60%)` }}
      />
      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.75, y: 60 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative inline-block"
        >
          <img
            src="/icons/hello.webp"
            alt="DxVoice"
            className="w-36 h-36 md:w-48 md:h-48 mx-auto"
          />
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="text-sm font-semibold tracking-[0.35em] uppercase mt-10"
          style={{ color: C1 }}
        >
          DxVoice
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-8xl font-semibold tracking-tighter mt-5 leading-[0.98]"
        >
          <span className="text-white">Every call answered.</span>
          <br />
          <span className="bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(120deg, ${C1}, ${C2})` }}>
            Every message captured.
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="text-white/60 text-lg md:text-2xl mt-8 leading-relaxed max-w-2xl mx-auto"
        >
          DxVoice doesn’t just answer the phone. It listens, understands and responds with
          natural, human-like conversation — giving every caller a professional, helpful
          experience, 24 hours a day. Every opportunity protected.
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.85 }}
          className="text-white/85 text-base md:text-lg font-medium mt-6 tracking-tight"
        >
          Always available. Always ready to answer.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1 }}
          className="flex items-center justify-center gap-6 mt-10"
        >
          <Link
            to="/contact"
            className="text-white font-medium rounded-full px-8 py-3.5 text-sm transition-transform hover:scale-105 shadow-lg"
            style={{ background: `linear-gradient(135deg, ${C1}, ${C2})`, boxShadow: `0 12px 32px ${C1}55` }}
          >
            Start Now
          </Link>
          <a href="#conversations" className="text-white/70 hover:text-white text-sm font-medium flex items-center gap-1 transition-colors">
            Hear DxVoice <ChevronRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

function Conversations() {
  return (
    <section id="conversations" className="bg-black py-24 md:py-32 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="text-center mb-14">
          <h2 className="text-white text-4xl md:text-6xl font-semibold tracking-tighter">
            Real conversations.
            <br />
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(120deg, ${C1}, ${C2})` }}>
              Professionally handled.
            </span>
          </h2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-4">
          {EXCHANGES.map((ex, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className="rounded-3xl p-6 h-full" style={{ background: 'linear-gradient(165deg, rgba(255,255,255,0.07), rgba(255,255,255,0.02))', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.09)' }}>
                <div className="flex flex-col gap-3">
                  <div className="self-start rounded-2xl rounded-tl-md bg-white/10 px-4 py-2.5">
                    <p className="text-white/85 text-[14px] leading-snug">“{ex.caller}”</p>
                  </div>
                  <div className="self-end rounded-2xl rounded-tr-md px-4 py-2.5" style={{ background: `linear-gradient(135deg, ${C1}, ${C2})` }}>
                    <p className="text-white text-[14px] leading-snug">“{ex.voice}”</p>
                  </div>
                </div>
                <p className="text-white/35 text-xs mt-4">Caller · then DxVoice</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="text-center mt-14">
          <p className="text-white text-3xl md:text-4xl font-semibold tracking-tighter">
            No “press 1.” No endless menus.{' '}
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(120deg, ${C1}, ${C2})` }}>Just a conversation.</span>
          </p>
          <p className="text-white/45 text-base md:text-lg mt-5 max-w-2xl mx-auto leading-relaxed">
            The caller speaks normally. DxVoice listens, understands and responds with
            natural, human-like conversation — the technology stays in the background.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

function MoreThanAnswering() {
  return (
    <section className="bg-[#f5f5f7] py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-6">
        <Reveal className="text-center mb-14">
          <h2 className="text-[#1d1d1f] text-4xl md:text-6xl font-semibold tracking-tighter">
            More than call answering.
          </h2>
          <p className="text-[#6e6e73] text-lg md:text-xl mt-6 max-w-2xl mx-auto leading-relaxed">
            DxVoice understands why someone is calling and responds within the authority
            you give it — and never pretends to be human.
          </p>
        </Reveal>
        <div className="grid sm:grid-cols-2 gap-3 max-w-3xl mx-auto">
          {CAPABILITIES.map((c, i) => (
            <Reveal key={c} delay={i * 0.04}>
              <div className="flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-[0_2px_12px_rgba(0,0,0,0.04)] h-full">
                <span className="w-2 h-2 rounded-full shrink-0" style={{ background: `linear-gradient(135deg, ${C1}, ${C2})` }} />
                <span className="text-[#1d1d1f] text-[15px] font-medium leading-snug">{c}</span>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="text-center mt-14">
          <p className="text-[#1d1d1f] text-2xl md:text-3xl font-semibold tracking-tighter leading-snug">
            Help the caller. Protect the opportunity.
            <br />
            <span style={{ color: C1 }}>Keep you in control.</span>
          </p>
        </Reveal>
      </div>
    </section>
  )
}

function AlwaysOpen() {
  return (
    <section className="bg-black py-24 md:py-32 border-t border-white/[0.06]">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <Reveal>
          <h2 className="text-white text-4xl md:text-6xl font-semibold tracking-tighter leading-[1.02]">
            Your business stays open for callers.
            <br />
            <span className="text-white/50">Even when you are not.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-white/55 text-lg md:text-xl mt-8 leading-relaxed max-w-2xl mx-auto">
            Customers don’t always call during office hours. They call before work, during lunch,
            in the evening, at weekends — and when your team is already busy.
          </p>
        </Reveal>
        <Reveal delay={0.18}>
          <div className="flex items-baseline justify-center gap-6 md:gap-12 mt-12">
            {[
              ['24', 'hours a day'],
              ['7', 'days a week'],
              ['365', 'days a year'],
            ].map(([n, l]) => (
              <div key={l}>
                <p className="text-5xl md:text-7xl font-semibold tracking-tighter bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(135deg, ${C1}, ${C2})` }}>{n}</p>
                <p className="text-white/45 text-sm mt-2">{l}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Wins() {
  return (
    <section className="bg-[#f5f5f7] py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="text-center mb-14">
          <h2 className="text-[#1d1d1f] text-4xl md:text-6xl font-semibold tracking-tighter">
            What DxVoice gives you.
          </h2>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {WINS.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.06}>
              <div className="rounded-3xl bg-white p-7 h-full shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
                <p className="text-[#1d1d1f] font-semibold text-lg tracking-tight">{w.title}</p>
                <p className="text-[#6e6e73] text-[15px] mt-3 leading-relaxed">{w.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Control() {
  return (
    <section className="bg-black py-24 md:py-32 border-t border-white/[0.06]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-14 md:gap-20">
          <Reveal>
            <h2 className="text-white text-4xl md:text-5xl font-semibold tracking-tighter">
              Built around your business.
            </h2>
            <p className="text-white/55 text-base md:text-lg mt-5 leading-relaxed">
              DxVoice should never sound like a generic call-centre script. You define how
              calls are greeted, what may be answered, what may be booked, who receives messages
              and when a person steps in. The intelligence works within the rules you set.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <h2 className="text-white text-4xl md:text-5xl font-semibold tracking-tighter">
              AI that knows when to hand over.
            </h2>
            <p className="text-white/55 text-base md:text-lg mt-5 leading-relaxed">
              Not every conversation should be handled by AI. If a caller asks for a person or
              needs something beyond its authority, DxVoice hands over gracefully.
            </p>
            <p className="mt-7 text-xl md:text-2xl font-semibold tracking-tight">
              <span className="text-white">AI when it helps.</span>{' '}
              <span className="bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(120deg, ${C1}, ${C2})` }}>A person when it matters.</span>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Industries() {
  return (
    <section className="bg-black py-20 md:py-24 border-t border-white/[0.06]">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <Reveal>
          <p className="text-sm font-semibold tracking-[0.25em] uppercase" style={{ color: C2 }}>Built for real businesses</p>
          <p className="text-white/55 text-base md:text-lg mt-4 max-w-xl mx-auto leading-relaxed">
            Anywhere a missed call can mean lost business, DxVoice earns its keep.
          </p>
        </Reveal>
        <div className="flex flex-wrap justify-center gap-2.5 mt-9">
          {INDUSTRIES.map((ind, i) => (
            <Reveal key={ind} delay={i * 0.03}>
              <span className="rounded-full bg-white/[0.06] border border-white/10 px-5 py-2.5 text-white/75 text-sm font-medium">
                {ind}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function VoiceCTA() {
  return (
    <section className="bg-black py-28 md:py-40 border-t border-white/[0.06]">
      <Reveal className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-5xl md:text-7xl font-semibold tracking-tighter leading-[1.0]">
          <span className="text-white">Your business can close.</span>
          <br />
          <span className="bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(120deg, ${C1}, ${C2})` }}>
            Your phones don’t have to.
          </span>
        </h2>
        <p className="text-white/55 text-lg md:text-xl mt-8 max-w-2xl mx-auto leading-relaxed">
          DxVoice keeps the conversation going — every call answered, every message captured,
          every opportunity protected.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mt-10">
          <Link
            to="/contact"
            className="text-white font-medium rounded-full px-9 py-4 text-sm transition-transform hover:scale-105 shadow-lg inline-flex items-center gap-2"
            style={{ background: `linear-gradient(135deg, ${C1}, ${C2})`, boxShadow: `0 12px 32px ${C1}55` }}
          >
            Start DxVoice <ArrowRight size={16} />
          </Link>
          <Link
            to="/apps/dxvoice"
            className="text-white/70 hover:text-white font-medium rounded-full px-9 py-4 text-sm border border-white/20 hover:border-white/40 transition-all inline-flex items-center gap-2"
          >
            Explore the product <ChevronRight size={16} />
          </Link>
        </div>
        <p className="text-white/35 text-sm mt-8">Tailored to your business — quoted within one working day.</p>
        <div className="mt-4">
          <ProductLegalLinks id="dxvoice" name="DxVoice" dark />
        </div>
      </Reveal>
    </section>
  )
}

export default function VoicePage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="bg-black antialiased">
      <Nav />
      <Hero />
      <Conversations />
      <MoreThanAnswering />
      <AlwaysOpen />
      <Wins />
      <Control />
      <Industries />
      <VoiceCTA />
      <Footer />
    </div>
  )
}
