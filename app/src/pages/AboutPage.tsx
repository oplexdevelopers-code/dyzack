import { useEffect } from 'react'
import { Link } from 'react-router'
import { ChevronRight } from 'lucide-react'
import { apps } from '@/data/apps'
import Reveal from '@/components/Reveal'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import AppIcon from '@/components/AppIcon'

const values = [
  {
    title: 'Simplicity is complexity, resolved.',
    body: 'Every screen, every flow, every word earns its place. If a feature needs a manual, it isn’t finished.',
  },
  {
    title: 'Invisible technology.',
    body: 'The most powerful software is the kind you never notice. Our apps disappear into the working day — and the work simply gets done.',
  },
  {
    title: 'Total control.',
    body: 'Your data, your command centres, your ecosystem. Nothing hidden, nothing held hostage, everything exportable.',
  },
  {
    title: 'Craft, end to end.',
    body: 'From the intro film on our homepage to the last pixel of a Command Centre — we sweat details most companies never see.',
  },
]

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = 'About — Dyzack'
    return () => { document.title = 'Dyzack' }
  }, [])

  return (
    <div className="bg-black antialiased min-h-screen">
      <Nav />

      <section className="relative pt-40 pb-24 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 65% 50% at 50% 28%, rgba(10,132,255,0.12) 0%, rgba(125,42,232,0.07) 45%, transparent 75%)',
          }}
        />
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <Reveal>
            <p className="text-[#0A84FF] text-sm font-semibold tracking-[0.3em] uppercase">About Dyzack</p>
            <h1 className="text-white text-5xl md:text-7xl font-semibold tracking-tighter mt-6 leading-[1.0]">
              We didn’t build eight apps.
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: 'linear-gradient(90deg,#168BFF,#21C8A5,#FF7A21)' }}
              >
                We built one instinct.
              </span>
            </h1>
            <p className="text-white/55 text-lg md:text-xl mt-10 max-w-3xl mx-auto leading-relaxed">
              Dyzack began with a simple observation: small and mid-sized businesses run on a dozen
              disconnected tools — one for messaging, one for rotas, one for documents, one for money —
              and none of them talk to each other. So we built the alternative: eight complete business
              applications, each with its own dedicated Command Centre, designed from day one as a single ecosystem.
            </p>
            <p className="text-white/55 text-lg md:text-xl mt-6 max-w-3xl mx-auto leading-relaxed">
              And we keep listening. Our customers' experiences help shape Dyzack — influencing how we
              simplify, refine and develop the platform around the way people actually work.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-28">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-5">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={(i % 2) * 0.08}>
                <div
                  className="rounded-[28px] p-9 h-full"
                  style={{
                    background: 'linear-gradient(165deg, rgba(255,255,255,0.07), rgba(255,255,255,0.02))',
                    boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.09)',
                  }}
                >
                  <h3 className="text-white text-2xl font-semibold tracking-tight">{v.title}</h3>
                  <p className="text-white/50 mt-3 leading-relaxed">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* honest launch framing */}
      <section className="pb-28">
        <div className="max-w-3xl mx-auto px-6">
          <Reveal>
            <div
              className="rounded-[32px] p-9 md:p-12 text-center relative overflow-hidden"
              style={{
                background: 'linear-gradient(165deg, rgba(10,132,255,0.14), rgba(125,42,232,0.08))',
                boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.10)',
              }}
            >
              <p className="text-[#64D2FF] text-sm font-semibold tracking-[0.25em] uppercase">Where we are</p>
              <h2 className="text-white text-3xl md:text-5xl font-semibold tracking-tighter mt-4 leading-tight">
                New company. Not new thinking.
              </h2>
              <p className="text-white/55 text-lg mt-6 leading-relaxed max-w-2xl mx-auto">
                Dyzack launches in 2026 with its founding customers. We'd rather tell you that
                than pretend to a history we don't have — because a company that sells honesty
                in software should start by practising it.
              </p>
              <p className="text-white/75 text-lg mt-6 leading-relaxed max-w-2xl mx-auto font-medium">
                Founding customers get launch pricing locked for life, a direct line to the people
                building the product, and a hand in what gets built next.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-1.5 mt-8 bg-[#0A84FF] hover:bg-[#0077ED] text-white text-sm font-semibold rounded-full px-7 py-3 transition-colors">
                Become a founding customer <ChevronRight size={15} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Reveal>
            <p className="text-white/40 text-sm font-semibold tracking-[0.25em] uppercase mb-8">The ecosystem</p>
            <div className="flex justify-center gap-3 flex-wrap">
              {apps.map((a) => (
                <Link key={a.id} to={`/apps/${a.id}`} className="transition-transform hover:-translate-y-1.5 duration-300">
                  <AppIcon icon={a.icon} colors={a.colors} size={56} />
                </Link>
              ))}
            </div>
            <p className="text-white/45 mt-8">
              Eight applications. One experience platform. One ecosystem.
            </p>
            <Link to="/#apps" className="text-[#0A84FF] hover:underline text-sm font-medium inline-flex items-center gap-1 mt-4">
              Meet the eight <ChevronRight size={15} />
            </Link>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  )
}
