import { useEffect } from 'react'
import { Link } from 'react-router'
import { ChevronRight } from 'lucide-react'
import Reveal from '@/components/Reveal'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

const studies = [
  {
    sector: 'Care services',
    title: 'The rota that wrote itself.',
    apps: ['DxHR', 'DxTime'],
    gradient: 'linear-gradient(150deg, rgba(117,78,247,0.18), rgba(10,132,255,0.10))',
    challenge: 'A 40-person care agency was running weekly rotas in spreadsheets — four hours of admin, double-bookings, and agency staff filling gaps nobody saw coming.',
    outcome: 'DxHR builds the week from contracted hours and leave. DxTime proves attendance with GPS clock-ins. For a team this size, typical rota admin falls from around four hours to roughly twenty minutes — and payroll can close the same day the month ends.',
    stat: '~20 min',
    statLabel: 'typical weekly rota admin, down from ~4 hours',
  },
  {
    sector: 'Property management',
    title: 'Every door, one clear view.',
    apps: ['DxProp'],
    gradient: 'linear-gradient(150deg, rgba(56,189,248,0.18), rgba(29,78,216,0.12))',
    challenge: 'A lettings group managing 300+ units was losing track of inspections, certificates and tenant repairs across email threads and filing cabinets.',
    outcome: 'DxProp tracks every certificate and renewal, and turns tenant reports into assigned, photographed, budget-approved work orders. At portfolio scale, compliance goes from a quarterly panic to a calm, current record.',
    stat: '300+',
    statLabel: 'units a single view can hold under live compliance watch',
  },
  {
    sector: 'Field services',
    title: 'The money that chased itself.',
    apps: ['DxLink', 'DxFinance', 'DxVoice'],
    gradient: 'linear-gradient(150deg, rgba(52,211,153,0.16), rgba(117,78,247,0.12))',
    challenge: 'A 25-engineer services firm quoted by text, invoiced by spreadsheet, and missed every call that came in while the team was on site — new work going straight to competitors.',
    outcome: 'DxLink runs the day from one thread; DxFinance invoices on job completion and chases payment automatically; DxVoice answers every call, books the survey and captures the lead — even mid-job. With invoices chased the moment they fall due, firms like this typically see payment times fall by two-thirds or more.',
    stat: '⅓',
    statLabel: 'of the wait — typical payment time with automatic chasing',
  },
]

export default function CaseStudiesPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = 'Case Studies — Dyzack'
    return () => { document.title = 'Dyzack' }
  }, [])

  return (
    <div className="bg-black antialiased min-h-screen">
      <Nav />

      <section className="relative pt-40 pb-16 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 60% 45% at 50% 25%, rgba(10,132,255,0.12) 0%, transparent 70%)',
          }}
        />
        <div className="max-w-3xl mx-auto px-6 text-center relative">
          <Reveal>
            <p className="text-[#0A84FF] text-sm font-semibold tracking-[0.3em] uppercase">Case studies</p>
            <h1 className="text-white text-5xl md:text-7xl font-semibold tracking-tighter mt-6">
              What changes on day one.
            </h1>
            <p className="text-white/55 text-lg md:text-xl mt-8 leading-relaxed">
              Three businesses, modelled on the ones we built Dyzack for.
            </p>
            <p className="text-white/35 text-sm mt-6 leading-relaxed max-w-xl mx-auto">
              These scenarios are illustrative — drawn from typical deployments of the eight applications,
              not from named customers. We'll publish real customer stories, with their permission, after launch.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-32">
        <div className="max-w-5xl mx-auto px-6 flex flex-col gap-8">
          {studies.map((s) => (
            <Reveal key={s.title} delay={0.05}>
              <article
                className="rounded-[36px] p-9 md:p-14 relative overflow-hidden"
                style={{ background: s.gradient, boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.10)' }}
              >
                <div className="flex flex-wrap items-center gap-3 mb-6">
                  <span className="text-white/50 text-xs font-semibold tracking-[0.2em] uppercase">{s.sector}</span>
                  <span className="text-white/20">·</span>
                  {s.apps.map((a) => (
                    <span key={a} className="text-[#64D2FF] text-xs font-semibold tracking-wide">{a}</span>
                  ))}
                </div>
                <h2 className="text-white text-3xl md:text-5xl font-semibold tracking-tighter leading-tight max-w-2xl">
                  {s.title}
                </h2>
                <div className="grid md:grid-cols-[1fr_auto] gap-10 mt-8 items-end">
                  <div>
                    <p className="text-white/60 leading-relaxed">{s.challenge}</p>
                    <p className="text-white/80 leading-relaxed mt-4">{s.outcome}</p>
                  </div>
                  <div className="text-center md:text-right shrink-0">
                    <p className="text-white text-5xl md:text-6xl font-semibold tracking-tighter">{s.stat}</p>
                    <p className="text-white/45 text-sm mt-2 max-w-[200px] md:ml-auto">{s.statLabel}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}

          <Reveal className="text-center mt-6">
            <p className="text-white/45">
              Your business could be the first real story.
            </p>
            <Link to="/contact" className="text-[#0A84FF] hover:underline text-sm font-medium inline-flex items-center gap-1 mt-3">
              Start the conversation <ChevronRight size={15} />
            </Link>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  )
}
