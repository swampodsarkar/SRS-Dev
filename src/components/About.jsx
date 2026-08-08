import { useEffect, useRef, useState } from 'react'
import { User } from 'lucide-react'

export default function About() {
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => e.isIntersecting && setVisible(true),
      { threshold: 0.2 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="about" className="section">
      <div
        ref={ref}
        className="container-px grid gap-10 lg:grid-cols-3"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'none' : 'translateY(20px)',
          transition: 'opacity 0.6s ease, transform 0.6s ease',
        }}
      >
        <div className="lg:col-span-1">
          <div className="card flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-border bg-bg text-sky-400">
              <User className="h-9 w-9" />
            </div>
            <div>
              <p className="text-lg font-semibold text-white">
                MD Shohanur Rahman Swampod
              </p>
              <p className="mt-1 text-sm text-muted">React Web Developer</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <h2 className="section-title">About Me</h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
            <p>
              I'm MD Shohanur Rahman Swampod, a React Web Developer passionate
              about building modern and responsive websites. I focus on clean
              UI, smooth user experiences and frontend development using modern
              web technologies.
            </p>
            <p>
              I enjoy turning ideas and designs into functional, responsive web
              experiences that look great across desktop, tablet and mobile
              devices.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
