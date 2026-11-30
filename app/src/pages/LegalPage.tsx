import { useEffect } from 'react'
import Reveal from '@/components/Reveal'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export interface LegalSection {
  heading: string
  body: string[]
}

export default function LegalPage({
  title,
  updated,
  intro,
  sections,
  eyebrow = 'Legal',
}: {
  title: string
  updated: string
  intro: string
  sections: LegalSection[]
  eyebrow?: string
}) {
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = `${title} — Dyzack`
    return () => { document.title = 'Dyzack' }
  }, [title])

  return (
    <div className="bg-black antialiased min-h-screen">
      <Nav />
      <section className="pt-40 pb-12">
        <div className="max-w-3xl mx-auto px-6">
          <Reveal>
            <p className="text-[#0A84FF] text-sm font-semibold tracking-[0.3em] uppercase">{eyebrow}</p>
            <h1 className="text-white text-4xl md:text-6xl font-semibold tracking-tighter mt-5">{title}</h1>
            <p className="text-white/35 text-sm mt-4">Last updated: {updated}</p>
            <p className="text-white/60 text-lg mt-8 leading-relaxed">{intro}</p>
          </Reveal>
        </div>
      </section>
      <section className="pb-32">
        <div className="max-w-3xl mx-auto px-6 flex flex-col gap-10">
          {sections.map((s, i) => (
            <Reveal key={s.heading} delay={0.03}>
              <div>
                <h2 className="text-white text-2xl font-semibold tracking-tight">
                  {i + 1}. {s.heading}
                </h2>
                {s.body.map((p, j) => (
                  <p key={j} className="text-white/55 mt-3 leading-relaxed">{p}</p>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  )
}
