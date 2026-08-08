import { useEffect, useRef, useState } from 'react'
import { Eye, X } from 'lucide-react'
import SaaSLanding from './projects/SaaSLanding'
import Ecommerce from './projects/Ecommerce'
import Dashboard from './projects/Dashboard'

const PROJECTS = [
  {
    id: '01',
    title: 'SaaS Landing Page',
    desc: 'A modern SaaS landing page designed with a clean interface, strong typography and responsive layout — built to turn visitors into customers.',
    features: ['Conversion-focused layout', 'Fast page load', 'Fully responsive'],
    stack: ['React', 'Tailwind CSS', 'JavaScript'],
    accent: 'from-sky-500/20 to-indigo-500/10',
    component: SaaSLanding,
  },
  {
    id: '02',
    title: 'E-commerce Website',
    desc: 'A modern e-commerce interface with product browsing, categories, cart and a clean shopping experience.',
    features: ['Product browsing', 'Category filtering', 'Cart & checkout UI'],
    stack: ['React', 'Tailwind CSS', 'JavaScript'],
    accent: 'from-emerald-500/20 to-teal-500/10',
    component: Ecommerce,
  },
  {
    id: '03',
    title: 'Admin Dashboard',
    desc: 'A modern dashboard interface featuring analytics, statistics, users and management sections.',
    features: ['Analytics charts', 'User management', 'Reusable components'],
    stack: ['React', 'Tailwind CSS', 'JavaScript'],
    accent: 'from-violet-500/20 to-purple-500/10',
    component: Dashboard,
  },
]

function ProjectPreview({ project }) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-bg">
      <div className={`absolute inset-0 bg-gradient-to-br ${project.accent}`} />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[78%] rounded-lg border border-border bg-surface/80 p-3 shadow-xl backdrop-blur-sm">
          <div className="mb-2 flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-red-400/70" />
            <span className="h-2 w-2 rounded-full bg-yellow-400/70" />
            <span className="h-2 w-2 rounded-full bg-green-400/70" />
          </div>
          <div className="space-y-2">
            <div className="h-2.5 w-2/3 rounded bg-white/15" />
            <div className="h-2 w-full rounded bg-white/10" />
            <div className="h-2 w-5/6 rounded bg-white/10" />
            <div className="mt-3 grid grid-cols-3 gap-2">
              <div className="h-10 rounded bg-white/10" />
              <div className="h-10 rounded bg-white/10" />
              <div className="h-10 rounded bg-white/10" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function PreviewModal({ project, onClose }) {
  const Comp = project.component
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-[60] flex flex-col bg-black/80 backdrop-blur-sm">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-white">{project.title}</span>
          <span className="hidden text-xs text-slate-400 sm:inline">Live preview</span>
        </div>
        <button
          onClick={onClose}
          className="rounded-lg border border-white/15 p-2 text-white hover:bg-white/10"
          aria-label="Close preview"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
      <div className="flex-1 overflow-auto bg-white">
        <div className="h-full min-h-[600px]">
          <Comp />
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const [visible, setVisible] = useState(false)
  const [active, setActive] = useState(null)
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => e.isIntersecting && setVisible(true),
      { threshold: 0.1 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="projects" className="section">
      <div className="container-px" ref={ref}>
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">
          Recent work built to help businesses attract customers and grow.
          Each project is fully responsive, fast and ready to customize for
          your brand. Click <span className="text-sky-400">Live Preview</span> to
          explore a working version.
        </p>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <article
              key={p.id}
              className="card flex flex-col hover:-translate-y-1"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'none' : 'translateY(20px)',
                transition: `opacity 0.5s ease ${i * 0.1}s, transform 0.5s ease ${i * 0.1}s`,
              }}
            >
              <ProjectPreview project={p} />

              <div className="mt-5 flex items-center gap-3">
                <span className="text-xs font-semibold text-sky-400">
                  {p.id}
                </span>
                <h3 className="text-lg font-semibold text-white">{p.title}</h3>
              </div>

              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                {p.desc}
              </p>

              <ul className="mt-4 space-y-1.5">
                {p.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-2 text-sm text-muted"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {p.stack.map((t) => (
                  <span key={t} className="badge">
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-5">
                <button
                  onClick={() => setActive(p)}
                  className="btn-primary w-full"
                >
                  <Eye className="h-4 w-4" />
                  Live Preview
                </button>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-muted">
          Looking for something custom?{' '}
          <a href="#contact" className="font-medium text-sky-400 hover:text-sky-300">
            Order a tailored project
          </a>{' '}
          built exactly for your business.
        </p>
      </div>

      {active && <PreviewModal project={active} onClose={() => setActive(null)} />}
    </section>
  )
}
