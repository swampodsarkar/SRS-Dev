import { NAV_LINKS } from '../data'

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="container-px py-12">
        <div className="flex flex-col items-center justify-between gap-8 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="text-lg font-bold text-white">
              MD Shohanur Rahman Swampod
            </p>
            <p className="mt-1 text-sm text-muted">
              React Web Developer | Modern UI/UX & Responsive Websites
            </p>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-muted transition hover:text-sky-400"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 border-t border-border pt-6 text-center text-xs text-muted">
          © 2026 MD Shohanur Rahman Swampod. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
