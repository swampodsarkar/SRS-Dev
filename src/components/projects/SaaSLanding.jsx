import { useState } from 'react'
import { Check, Star, ArrowRight, Menu, X, Zap, Shield, BarChart3, Sparkles, Globe, Layers, Rocket, Quote } from 'lucide-react'

const NAV = ['Product', 'Features', 'Pricing', 'Customers', 'Resources']

const HIGHLIGHTS = [
  { icon: Zap, title: 'Ship in minutes', desc: 'Publish a polished page before your coffee gets cold.' },
  { icon: Globe, title: 'Global edge CDN', desc: 'Sub-second loads for visitors anywhere on earth.' },
  { icon: Layers, title: '100+ building blocks', desc: 'Sections, components and themes that just work.' },
  { icon: Rocket, title: 'Built to convert', desc: 'Patterns tested across thousands of launches.' },
]

const FEATURES = [
  { icon: Zap, title: 'Lightning-fast performance', desc: 'Optimized builds that load in under a second on any device.' },
  { icon: Shield, title: 'Secure by default', desc: 'Best-practice security, privacy and compliance baked in.' },
  { icon: BarChart3, title: 'Built-in analytics', desc: 'Understand visitors and grow with real, actionable data.' },
  { icon: Sparkles, title: 'Effortless customization', desc: 'Make it yours with a visual editor — no code required.' },
  { icon: Layers, title: 'Reusable components', desc: 'A clean component library keeps everything consistent.' },
  { icon: Globe, title: 'Worldwide delivery', desc: 'Edge hosting keeps your page fast around the globe.' },
]

const PLANS = [
  { name: 'Starter', price: '$9', period: '/mo', features: ['1 Project', 'Basic analytics', 'Community support', 'Nexus subdomain'] },
  { name: 'Pro', price: '$29', period: '/mo', featured: true, features: ['Unlimited projects', 'Advanced analytics', 'Priority support', 'Custom domain', 'A/B testing'] },
  { name: 'Team', price: '$99', period: '/mo', features: ['Everything in Pro', 'Unlimited members', 'SSO & roles', 'Dedicated manager', 'Audit log'] },
]

const LOGOS = ['Acme', 'Globex', 'Initech', 'Umbrella', 'Hooli', 'Stark', 'Wayne', 'Soylent']

const TESTIMONIALS = [
  { name: 'Ayesha K.', role: 'Startup Founder', text: 'Our signups doubled after launching with Nexus. Clean, fast and genuinely conversion-focused.' },
  { name: 'Rahim M.', role: 'Growth Marketer', text: 'A premium feel without a heavy build. We shipped our campaign page in a single weekend.' },
  { name: 'Sara L.', role: 'Product Lead', text: 'The analytics alone paid for the plan. Beautiful, fast and easy for the whole team to manage.' },
  { name: 'Tanvir H.', role: 'CTO', text: 'Finally a landing platform our engineers actually respect. Clean output, no bloat.' },
]

const FAQ = [
  { q: 'Do I need to know how to code?', a: 'Not at all. Nexus is visual-first, but every page exports clean React + Tailwind if you want it.' },
  { q: 'Can I use my own domain?', a: 'Yes — Pro and Team plans include custom domains with automatic SSL.' },
  { q: 'Is it really fast?', a: 'Pages are statically generated and served from a global edge CDN, typically under 1s.' },
  { q: 'Can I cancel anytime?', a: 'Absolutely. No contracts, cancel or downgrade whenever you like.' },
]

export default function SaaSLanding() {
  const [open, setOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [faq, setFaq] = useState(0)

  return (
    <div className="min-h-full bg-slate-950 text-slate-100">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2 font-bold text-lg">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-indigo-500 text-slate-900">N</span>
            Nexus
          </div>
          <nav className="hidden gap-8 text-sm text-slate-300 md:flex">
            {NAV.map((n) => (
              <a key={n} href="#" className="transition hover:text-white">{n}</a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a href="#" className="hidden text-sm text-slate-300 hover:text-white sm:block">Sign in</a>
            <button className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-200">Get started</button>
            <button className="md:hidden" onClick={() => setOpen((v) => !v)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
          </div>
        </div>
        {open && (
          <div className="border-t border-white/10 px-6 py-4 text-sm text-slate-300 md:hidden">
            {NAV.map((n) => (<a key={n} href="#" className="block py-2">{n}</a>))}
          </div>
        )}
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(45%_40%_at_50%_0%,rgba(56,189,248,0.20),transparent)]" />
        <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute right-1/4 top-10 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-20 text-center sm:pt-28">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-slate-300">
            <Sparkles className="h-3.5 w-3.5 text-sky-400" /> New • Nexus 2.0 is live
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl">
            Launch your product with a{' '}
            <span className="bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-400 bg-clip-text text-transparent">
              landing page that converts
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-slate-300">
            Nexus helps modern teams ship beautiful, fast landing pages — no code required.
            Built with React and Tailwind CSS under the hood.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <button className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-200">
              Start free trial <ArrowRight className="h-4 w-4" />
            </button>
            <button className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
              Book a demo
            </button>
          </div>
          <p className="mt-4 text-xs text-slate-500">No credit card required • 14-day free trial • Cancel anytime</p>

          <div className="mx-auto mt-14 max-w-4xl">
            <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-2 shadow-2xl shadow-sky-500/10">
              <div className="mb-3 flex items-center gap-1.5 px-2 pt-1">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
                <span className="ml-3 text-xs text-slate-500">app.nexus.io</span>
              </div>
              <div className="relative grid h-64 gap-3 rounded-xl bg-gradient-to-br from-sky-500/15 via-indigo-500/10 to-transparent p-4 sm:h-80 sm:grid-cols-3">
                <div className="hidden flex-col gap-3 sm:flex">
                  <div className="rounded-lg border border-white/10 bg-slate-900/80 p-3 text-left">
                    <div className="h-2 w-16 rounded bg-white/20" />
                    <div className="mt-2 h-2 w-24 rounded bg-white/10" />
                    <div className="mt-3 h-7 w-20 rounded bg-sky-400/80" />
                  </div>
                  <div className="rounded-lg border border-white/10 bg-slate-900/80 p-3">
                    <div className="flex -space-x-2">
                      {['bg-sky-400', 'bg-emerald-400', 'bg-violet-400'].map((c, i) => (
                        <span key={i} className={`h-6 w-6 rounded-full ${c} border-2 border-slate-900`} />
                      ))}
                    </div>
                    <p className="mt-2 text-xs text-slate-400">+2.4k this week</p>
                  </div>
                </div>
                <div className="rounded-lg border border-white/10 bg-slate-900/80 p-3 sm:col-span-2">
                  <div className="mb-3 flex items-center justify-between">
                    <div className="h-2 w-20 rounded bg-white/20" />
                    <div className="h-2 w-10 rounded bg-white/10" />
                  </div>
                  <div className="flex h-32 items-end gap-1.5">
                    {[40, 55, 48, 70, 60, 82, 76, 92, 88, 100, 96, 110].map((h, i) => (
                      <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-indigo-500/60 to-sky-400" style={{ height: `${(h / 110) * 100}%` }} />
                    ))}
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {[1, 2, 3].map((i) => (<div key={i} className="h-8 rounded bg-white/10" />))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-6 py-8">
          <span className="text-xs font-medium uppercase tracking-wider text-slate-500">Trusted by teams at</span>
          {LOGOS.map((l) => (<span key={l} className="text-lg font-semibold text-slate-500">{l}</span>))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((h) => {
            const Icon = h.icon
            return (
              <div key={h.title} className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400/20 to-indigo-500/20 text-sky-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-semibold">{h.title}</h3>
                <p className="mt-1.5 text-sm text-slate-400">{h.desc}</p>
              </div>
            )
          })}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Everything you need to grow</h2>
          <p className="mt-3 text-slate-300">Powerful features that help you launch faster and convert better.</p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => {
            const Icon = f.icon
            return (
              <div key={f.title} className="group rounded-2xl border border-white/10 bg-slate-900 p-6 transition hover:-translate-y-1 hover:border-sky-400/40">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/15 text-sky-300 transition group-hover:bg-sky-500/25">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{f.desc}</p>
              </div>
            )
          })}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-900/40 p-8 sm:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Turn data into decisions</h2>
              <p className="mt-3 text-slate-300">Understand exactly how visitors move through your funnel and where to optimize next.</p>
              <ul className="mt-6 space-y-3">
                {['Real-time visitor insights', 'Cohort & retention analysis', 'One-click export to CSV'].map((t) => (
                  <li key={t} className="flex items-center gap-2 text-sm text-slate-300">
                    <Check className="h-4 w-4 text-sky-400" /> {t}
                  </li>
                ))}
              </ul>
              <button className="mt-7 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-200">
                Explore analytics <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-5">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Conversion funnel</span><span className="text-emerald-400">+18.2%</span>
              </div>
              <div className="mt-4 space-y-3">
                {[['Visitors', 100, 'bg-sky-400'], ['Signed up', 64, 'bg-indigo-400'], ['Activated', 38, 'bg-violet-400'], ['Paid', 21, 'bg-emerald-400']].map(([label, w, c]) => (
                  <div key={label}>
                    <div className="mb-1 flex justify-between text-xs text-slate-400"><span>{label}</span><span>{w}%</span></div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                      <div className={`h-full rounded-full ${c}`} style={{ width: `${w}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Simple, transparent pricing</h2>
          <p className="mt-3 text-slate-300">Start free. Upgrade when you're ready.</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PLANS.map((p) => (
            <div key={p.name} className={`relative rounded-3xl border p-7 transition hover:-translate-y-1 ${p.featured ? 'border-sky-400 bg-slate-900 shadow-xl shadow-sky-500/10' : 'border-white/10 bg-slate-900/50'}`}>
              {p.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-sky-400 to-indigo-400 px-3 py-1 text-xs font-semibold text-slate-900">Most popular</span>
              )}
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className="mt-3 flex items-end gap-1">
                <span className="text-4xl font-extrabold">{p.price}</span>
                <span className="pb-1 text-sm text-slate-400">{p.period}</span>
              </p>
              <ul className="mt-5 space-y-3 text-sm text-slate-300">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2"><Check className="h-4 w-4 text-sky-400" /> {f}</li>
                ))}
              </ul>
              <button className={`mt-7 w-full rounded-lg py-2.5 text-sm font-semibold transition ${p.featured ? 'bg-white text-slate-900 hover:bg-slate-200' : 'border border-white/15 text-white hover:bg-white/10'}`}>
                Choose {p.name}
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight">Loved by growing teams</h2>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="relative rounded-2xl border border-white/10 bg-slate-900 p-6">
              <Quote className="absolute right-5 top-5 h-8 w-8 text-white/5" />
              <div className="flex gap-1 text-amber-400"><Star className="h-4 w-4 fill-current" /><Star className="h-4 w-4 fill-current" /><Star className="h-4 w-4 fill-current" /><Star className="h-4 w-4 fill-current" /><Star className="h-4 w-4 fill-current" /></div>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">"{t.text}"</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 text-sm font-bold text-slate-900">{t.name[0]}</div>
                <div><p className="text-sm font-semibold">{t.name}</p><p className="text-xs text-slate-400">{t.role}</p></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-center text-3xl font-bold tracking-tight">Frequently asked questions</h2>
          <div className="mt-8 space-y-3">
            {FAQ.map((f, i) => (
              <div key={f.q} className="overflow-hidden rounded-xl border border-white/10 bg-slate-900">
                <button onClick={() => setFaq(i === faq ? -1 : i)} className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-medium">
                  {f.q}
                  <span className={`text-slate-400 transition ${i === faq ? 'rotate-45' : ''}`}>+</span>
                </button>
                {i === faq && <p className="px-5 pb-4 text-sm text-slate-400">{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-20">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-sky-500/15 via-indigo-500/10 to-transparent px-8 py-16 text-center">
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-sky-500/10 blur-3xl" />
          <div className="absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-indigo-500/10 blur-3xl" />
          <h2 className="relative text-3xl font-bold tracking-tight sm:text-4xl">Start building today</h2>
          <p className="relative mx-auto mt-3 max-w-md text-slate-300">Join thousands of teams shipping faster with Nexus.</p>
          {sent ? (
            <p className="relative mt-6 font-semibold text-emerald-400">Thanks! Check your inbox for early access.</p>
          ) : (
            <form className="relative mx-auto mt-7 flex max-w-md flex-col gap-3 sm:flex-row" onSubmit={(e) => { e.preventDefault(); if (email) setSent(true) }}>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="flex-1 rounded-lg border border-white/15 bg-slate-900 px-4 py-3 text-sm outline-none focus:border-sky-400" />
              <button type="submit" className="rounded-lg bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-200">Get early access</button>
            </form>
          )}
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-2 font-bold">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-sky-400 to-indigo-500 text-slate-900">N</span>
            Nexus
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-400">
            {NAV.map((n) => (<a key={n} href="#" className="hover:text-white">{n}</a>))}
          </div>
          <p className="text-sm text-slate-500">© 2026 Nexus. Demo built with React + Tailwind.</p>
        </div>
      </footer>
    </div>
  )
}
