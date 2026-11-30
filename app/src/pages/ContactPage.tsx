import { useEffect, useState } from 'react'
import Reveal from '@/components/Reveal'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

const topics = ['Sales & pricing', 'Support', 'Partnerships', 'Press', 'Something else']

export default function ContactPage() {
  const [topic, setTopic] = useState(topics[0])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = 'Contact — Dyzack'
    return () => { document.title = 'Dyzack' }
  }, [])

  const send = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`[${topic}] Enquiry from ${name || 'website visitor'}`)
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`)
    window.location.href = `mailto:hello@dyzack.com?subject=${subject}&body=${body}`
  }

  const inputCls =
    'w-full bg-white/[0.06] border border-white/10 rounded-2xl px-5 py-3.5 text-white placeholder-white/30 outline-none focus:border-[#0A84FF] transition-colors'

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
            <p className="text-[#0A84FF] text-sm font-semibold tracking-[0.3em] uppercase">Contact</p>
            <h1 className="text-white text-5xl md:text-7xl font-semibold tracking-tighter mt-6">
              Talk to a human.
            </h1>
            <p className="text-white/55 text-lg md:text-xl mt-8 leading-relaxed">
              Questions about the eight applications, the ecosystem, or anything in between —
              we answer every message personally.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-32">
        <div className="max-w-2xl mx-auto px-6">
          <Reveal delay={0.1}>
            <form
              onSubmit={send}
              className="rounded-[32px] p-8 md:p-10"
              style={{
                background: 'linear-gradient(165deg, rgba(255,255,255,0.07), rgba(255,255,255,0.02))',
                boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.10)',
              }}
            >
              <p className="text-white/50 text-xs font-semibold tracking-[0.2em] uppercase mb-4">What is this about?</p>
              <div className="flex flex-wrap gap-2.5 mb-8">
                {topics.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTopic(t)}
                    className={`rounded-full px-4 py-2 text-sm transition-colors ${
                      topic === t
                        ? 'bg-[#0A84FF] text-white'
                        : 'bg-white/[0.06] text-white/60 hover:text-white border border-white/10'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <input className={inputCls} placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input className={inputCls} type="email" placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <textarea
                className={`${inputCls} mt-4 min-h-[140px] resize-y`}
                placeholder="Tell us what you need…"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
              <button
                type="submit"
                className="mt-6 w-full bg-[#0A84FF] hover:bg-[#0077ED] text-white font-semibold rounded-full py-3.5 text-sm transition-colors"
              >
                Send message
              </button>
              <p className="text-white/30 text-xs text-center mt-4">
                Opens your email app, addressed to hello@dyzack.com — nothing is stored on this site.
              </p>
            </form>
          </Reveal>

          <Reveal delay={0.15} className="mt-8 text-center">
            <p className="text-white/40 text-sm leading-relaxed">
              Already using an application? Every product has a built-in AI Assistant and Contact Support
              channels — live chat, screenshots, screen recordings and remote sessions — on its own page.
            </p>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  )
}
