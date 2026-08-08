import { useEffect, useRef, useState } from 'react'
import {
  Atom,
  FileCode2,
  Hash,
  Palette,
  Wind,
  Smartphone,
  GitBranch,
  Github,
  Figma,
} from 'lucide-react'

const SKILLS = [
  { name: 'React', icon: Atom },
  { name: 'JavaScript', icon: FileCode2 },
  { name: 'HTML5', icon: Hash },
  { name: 'CSS3', icon: Palette },
  { name: 'Tailwind CSS', icon: Wind },
  { name: 'Responsive Web Design', icon: Smartphone },
  { name: 'Git', icon: GitBranch },
  { name: 'GitHub', icon: Github },
  { name: 'Figma', icon: Figma },
]

export default function Skills() {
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
    <section id="skills" className="section">
      <div className="container-px" ref={ref}>
        <h2 className="section-title">Technologies I Work With</h2>
        <p className="section-subtitle">
          Tools and technologies I use to build modern, responsive frontends.
        </p>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3">
          {SKILLS.map((s, i) => {
            const Icon = s.icon
            return (
              <div
                key={s.name}
                className="card flex items-center gap-3 hover:-translate-y-1"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'none' : 'translateY(16px)',
                  transition: `opacity 0.4s ease ${i * 0.05}s, transform 0.4s ease ${i * 0.05}s`,
                }}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-bg text-sky-400">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-medium text-white">{s.name}</span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
