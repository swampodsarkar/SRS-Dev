import { useState } from 'react'
import { Github, Briefcase, BadgeDollarSign, Mail, Send } from 'lucide-react'
import { SOCIAL_LINKS } from '../data'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', details: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`New project inquiry from ${form.name}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nDetails:\n${form.details}`
    )
    window.location.href = `mailto:your.email@example.com?subject=${subject}&body=${body}`
    setSent(true)
  }

  const links = [
    { label: 'GitHub', href: SOCIAL_LINKS.github, icon: Github },
    { label: 'Fiverr', href: SOCIAL_LINKS.fiverr, icon: Briefcase },
    { label: 'Upwork', href: SOCIAL_LINKS.upwork, icon: BadgeDollarSign },
    { label: 'Email', href: SOCIAL_LINKS.email, icon: Mail },
  ]

  return (
    <section id="contact" className="section">
      <div className="container-px">
        <h2 className="section-title">Let's Talk About Your Project</h2>
        <p className="section-subtitle">
          Have an idea or need a modern website? Feel free to get in touch.
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-5">
          <form onSubmit={handleSubmit} className="lg:col-span-3">
            <div className="space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-white placeholder:text-muted/60 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-white placeholder:text-muted/60 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                />
              </div>

              <div>
                <label
                  htmlFor="details"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Project Details
                </label>
                <textarea
                  id="details"
                  name="details"
                  rows={5}
                  required
                  value={form.details}
                  onChange={handleChange}
                  placeholder="Tell me about your project, goals and timeline..."
                  className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-white placeholder:text-muted/60 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                />
              </div>

              <button type="submit" className="btn-primary w-full sm:w-auto">
                <Send className="h-4 w-4" />
                Send Message
              </button>

              {sent && (
                <p className="text-sm text-emerald-400">
                  Thanks! Your email client should open now. (Update the address
                  in Contact.jsx to receive messages.)
                </p>
              )}
            </div>
          </form>

          <div className="lg:col-span-2">
            <div className="card h-full">
              <h3 className="text-base font-semibold text-white">
                Connect with me
              </h3>
              <p className="mt-2 text-sm text-muted">
                Reach out on your preferred platform.
              </p>
              <div className="mt-5 space-y-3">
                {links.map((l) => {
                  const Icon = l.icon
                  return (
                    <a
                      key={l.label}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3 rounded-lg border border-border bg-bg px-4 py-3 text-sm font-medium text-gray-200 transition hover:border-sky-500/60 hover:text-sky-400"
                    >
                      <Icon className="h-5 w-5 text-sky-400" />
                      {l.label}
                    </a>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
