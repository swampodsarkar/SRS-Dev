import { useEffect, useRef, useState } from 'react'
import {
  Code2,
  Smartphone,
  LayoutTemplate,
  Figma,
  Github,
  ArrowUpRight,
} from 'lucide-react'

const SERVICES = [
  {
    icon: Code2,
    title: 'React Website Development',
    desc: 'Build modern and responsive websites using React and modern frontend technologies.',
  },
  {
    icon: Smartphone,
    title: 'Responsive Web Design',
    desc: 'Create websites that work beautifully across mobile, tablet and desktop.',
  },
  {
    icon: LayoutTemplate,
    title: 'Landing Page Development',
    desc: 'Build modern, conversion-focused landing pages for businesses, products and startups.',
  },
  {
    icon: Figma,
    title: 'Figma/UI to React',
    desc: 'Convert UI designs into clean, responsive and reusable React components.',
  },
]

export default function Services() {
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => e.isIntersecting && setVisible(true),
      { threshold: 0.15 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="services" className="section">
      <div className="container-px" ref={ref}>
        <h2 className="section-title">What I Can Do</h2>
        <p className="section-subtitle">
          Focused services to help businesses and individuals launch modern,
          responsive web experiences.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => {
            const Icon = s.icon
            return (
              <div
                key={s.title}
                className="card group hover:-translate-y-1"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'none' : 'translateY(20px)',
                  transition: `opacity 0.5s ease ${i * 0.08}s, transform 0.5s ease ${i * 0.08}s`,
                }}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-bg text-sky-400 transition group-hover:border-sky-500/60">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {s.desc}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
