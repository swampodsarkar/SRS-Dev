import { ArrowRight, Code2, CheckCircle2 } from 'lucide-react'

const TECH = ['React', 'JavaScript', 'Tailwind CSS', 'Responsive Design']

function CodeVisual() {
  return (
    <div className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-6 rounded-3xl bg-sky-500/10 blur-3xl"
      />
      <div className="relative rounded-2xl border border-border bg-surface p-4 shadow-2xl">
        <div className="mb-3 flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full bg-red-400/70" />
          <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
          <span className="h-3 w-3 rounded-full bg-green-400/70" />
          <span className="ml-3 text-xs text-muted">App.jsx</span>
        </div>
        <pre className="overflow-hidden text-left text-[13px] leading-relaxed">
          <code>
            <span className="text-fuchsia-400">import</span>{' '}
            <span className="text-sky-300">{'{ useState }'}</span>{' '}
            <span className="text-fuchsia-400">from</span>{' '}
            <span className="text-emerald-300">'react'</span>
            <span className="text-gray-500">;</span>
            {'\n\n'}
            <span className="text-fuchsia-400">export default</span>{' '}
            <span className="text-fuchsia-400">function</span>{' '}
            <span className="text-sky-300">App</span>
            <span className="text-gray-500">() {'{'}</span>
            {'\n  '}
            <span className="text-fuchsia-400">const</span> [count, setCount] ={' '}
            <span className="text-sky-300">useState</span>
            <span className="text-gray-500">(0);</span>
            {'\n\n  '}
            <span className="text-fuchsia-400">return</span> {'('}
            {'\n    '}
            <span className="text-gray-500">{'<'}</span>
            <span className="text-sky-300">main</span>{' '}
            <span className="text-amber-300">className</span>=
            <span className="text-emerald-300">"responsive"</span>
            <span className="text-gray-500">{'>'}</span>
            {'\n      '}
            <span className="text-gray-500">{'<'}</span>
            <span className="text-sky-300">Hero</span> {'/'}
            <span className="text-gray-500">{'>'}</span>
            {'\n      '}
            <span className="text-gray-500">{'<'}</span>
            <span className="text-sky-300">Projects</span> {'/'}
            <span className="text-gray-500">{'>'}</span>
            {'\n    '}
            <span className="text-gray-500">{'</'}</span>
            <span className="text-sky-300">main</span>
            <span className="text-gray-500">{'>'}</span>
            {'\n  '}
            <span className="text-gray-500">);</span>
            {'\n'}
            <span className="text-gray-500">{'}'}</span>
          </code>
        </pre>
      </div>

      <div className="absolute -bottom-4 -left-4 hidden rounded-xl border border-border bg-bg px-4 py-3 shadow-xl sm:flex sm:items-center sm:gap-2">
        <Code2 className="h-4 w-4 text-sky-400" />
        <span className="text-xs font-medium text-white">React + Vite</span>
      </div>
      <div className="absolute -right-3 -top-4 hidden rounded-xl border border-border bg-bg px-4 py-3 shadow-xl sm:flex sm:items-center sm:gap-2">
        <CheckCircle2 className="h-4 w-4 text-emerald-400" />
        <span className="text-xs font-medium text-white">100% Responsive</span>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_70%_0%,rgba(56,189,248,0.08),transparent)]"
      />
      <div className="container-px grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-2">
        <div className="animate-fade-up">
          <span className="badge">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Available for Freelance Projects
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            I Build Modern, Fast &amp; Responsive Websites
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            I'm MD Shohanur Rahman Swampod, a React Web Developer focused on
            creating modern UI, responsive websites and clean frontend
            experiences for businesses, startups and individuals.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary px-6 py-3">
              View My Work
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#contact" className="btn-secondary px-6 py-3">
              Hire Me
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {TECH.map((t) => (
              <span key={t} className="badge">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="animate-fade-up [animation-delay:120ms]">
          <CodeVisual />
        </div>
      </div>
    </section>
  )
}
