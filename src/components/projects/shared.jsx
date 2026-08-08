export const PROJECT_THEME = {
  saas: {
    accent: 'sky',
    gradient: 'from-sky-500/20 to-indigo-500/10',
  },
  ecom: {
    accent: 'emerald',
    gradient: 'from-emerald-500/20 to-teal-500/10',
  },
  dashboard: {
    accent: 'violet',
    gradient: 'from-violet-500/20 to-purple-500/10',
  },
}

export function Button({ children, variant = 'primary', className = '', ...props }) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition focus:outline-none'
  const styles =
    variant === 'primary'
      ? 'bg-white text-slate-900 hover:bg-slate-100'
      : 'border border-white/20 text-white hover:bg-white/10'
  return (
    <button className={`${base} ${styles} ${className}`} {...props}>
      {children}
    </button>
  )
}
