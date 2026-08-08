import { Sparkles, Smartphone, Code2, MessagesSquare } from 'lucide-react'

const FEATURES = [
  {
    icon: Sparkles,
    title: 'Modern Design',
    desc: 'Clean and visually appealing interfaces.',
  },
  {
    icon: Smartphone,
    title: 'Responsive Experience',
    desc: 'Websites optimized for desktop, tablet and mobile.',
  },
  {
    icon: Code2,
    title: 'Clean Frontend',
    desc: 'Organized and maintainable React-based frontend.',
  },
  {
    icon: MessagesSquare,
    title: 'Clear Communication',
    desc: 'Professional communication and attention to client requirements.',
  },
]

export default function Why() {
  return (
    <section className="section">
      <div className="container-px">
        <h2 className="section-title">Why Work With Me</h2>
        <p className="section-subtitle">
          A reliable, professional approach to every project.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => {
            const Icon = f.icon
            return (
              <div key={f.title} className="card">
                <Icon className="h-6 w-6 text-sky-400" />
                <h3 className="mt-4 text-base font-semibold text-white">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {f.desc}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
