import { useState } from 'react'
import {
  LayoutDashboard, Users, BarChart3, ShoppingBag, Settings, Bell, Search, TrendingUp,
  TrendingDown, Menu, X, ArrowUpRight, Activity, DollarSign, CreditCard, Download, Filter, ChevronRight,
} from 'lucide-react'

const STATS = [
  { label: 'Revenue', value: '$48.2k', change: '+12.5%', up: true, icon: DollarSign, spark: [20, 28, 24, 35, 30, 42, 48] },
  { label: 'Active Users', value: '2,318', change: '+8.1%', up: true, icon: Users, spark: [12, 18, 16, 22, 25, 28, 31] },
  { label: 'Orders', value: '1,024', change: '-2.3%', up: false, icon: ShoppingBag, spark: [40, 38, 35, 30, 33, 28, 26] },
  { label: 'Conversion', value: '3.6%', change: '+0.8%', up: true, icon: CreditCard, spark: [2, 2.4, 2.2, 3, 3.2, 3.4, 3.6] },
]

const SALES = [42, 55, 48, 70, 65, 80, 76, 92, 88, 95, 110, 105]
const TRAFFIC = [30, 45, 38, 60, 52, 70, 65, 80, 75, 90, 85, 100]
const CHANNELS = [
  { name: 'Organic search', value: 48, color: 'bg-violet-400' },
  { name: 'Referral', value: 27, color: 'bg-sky-400' },
  { name: 'Social', value: 15, color: 'bg-emerald-400' },
  { name: 'Email', value: 10, color: 'bg-amber-400' },
]
const ACTIVITY = [
  { user: 'Ayesha', action: 'created a new project', time: '2m ago', color: 'bg-sky-400' },
  { user: 'Rahim', action: 'upgraded to Pro', time: '18m ago', color: 'bg-emerald-400' },
  { user: 'Sara', action: 'left a comment', time: '1h ago', color: 'bg-violet-400' },
  { user: 'Tanvir', action: 'invited a teammate', time: '3h ago', color: 'bg-amber-400' },
]
const USERS = [
  { name: 'Ayesha Khan', email: 'ayesha@example.com', role: 'Admin', status: 'Active' },
  { name: 'Rahim M', email: 'rahim@example.com', role: 'Editor', status: 'Active' },
  { name: 'Sara L', email: 'sara@example.com', role: 'Viewer', status: 'Pending' },
  { name: 'Tanvir H', email: 'tanvir@example.com', role: 'Editor', status: 'Active' },
]

function Sparkline({ data }) {
  const max = Math.max(...data)
  return (
    <div className="flex h-8 items-end gap-1">
      {data.map((d, i) => (<div key={i} className="flex-1 rounded-sm bg-violet-400/60" style={{ height: `${(d / max) * 100}%` }} />))}
    </div>
  )
}

function BarChart({ data, className = '' }) {
  const max = Math.max(...data)
  return (
    <div className={`flex items-end gap-1.5 ${className}`}>
      {data.map((s, i) => (<div key={i} className="flex-1 rounded-t bg-gradient-to-t from-violet-500/40 to-violet-400 transition hover:from-violet-400 hover:to-violet-300" style={{ height: `${(s / max) * 100}%` }} title={`${s}`} />))}
    </div>
  )
}

export default function Dashboard() {
  const [tab, setTab] = useState('overview')
  const [menu, setMenu] = useState(false)

  const tabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'orders', label: 'Orders', icon: ShoppingBag },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]

  return (
    <div className="flex min-h-full bg-slate-950 text-slate-100">
      <aside className={`fixed inset-y-0 left-0 z-30 flex w-64 transform flex-col border-r border-white/10 bg-slate-900 p-5 transition lg:static lg:translate-x-0 ${menu ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="mb-8 flex items-center gap-2 font-bold text-lg">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-400 to-indigo-500 text-slate-900">P</span>
          Pulse
        </div>
        <nav className="flex-1 space-y-1">
          {tabs.map((t) => {
            const Icon = t.icon
            return (
              <button key={t.id} onClick={() => { setTab(t.id); setMenu(false) }} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${tab === t.id ? 'bg-violet-500/20 text-violet-200' : 'text-slate-300 hover:bg-white/5'}`}>
                <Icon className="h-4 w-4" /> {t.label}
              </button>
            )
          })}
        </nav>
        <div className="rounded-xl border border-white/10 bg-slate-950/60 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-400 to-indigo-500 text-sm font-bold">SR</div>
            <div className="min-w-0"><p className="truncate text-sm font-medium">S. Rahman</p><p className="truncate text-xs text-slate-500">Admin</p></div>
          </div>
        </div>
      </aside>

      {menu && <div className="fixed inset-0 z-20 bg-black/50 lg:hidden" onClick={() => setMenu(false)} />}

      <div className="flex-1">
        <header className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div className="flex items-center gap-3">
            <button className="lg:hidden" onClick={() => setMenu(true)} aria-label="Open menu"><Menu /></button>
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input placeholder="Search..." className="w-56 rounded-lg border border-white/15 bg-slate-900 py-2 pl-9 pr-3 text-sm outline-none focus:border-violet-400" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="hidden rounded-lg border border-white/15 px-3 py-2 text-sm text-slate-300 transition hover:bg-white/5 sm:inline-flex sm:items-center sm:gap-2"><Download className="h-4 w-4" /> Export</button>
            <button className="relative rounded-lg border border-white/15 p-2 transition hover:bg-white/5" aria-label="Notifications"><Bell className="h-4 w-4" /><span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-rose-400" /></button>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-400 to-indigo-500 text-sm font-bold">SR</div>
          </div>
        </header>

        <main className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl font-bold capitalize">{tab}</h1>
              <p className="mt-1 text-sm text-slate-400">Welcome back, here's what's happening.</p>
            </div>
            <button className="rounded-lg bg-violet-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-400">+ New report</button>
          </div>

          {tab === 'overview' && (
            <>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {STATS.map((s) => {
                  const Icon = s.icon
                  return (
                    <div key={s.label} className="rounded-2xl border border-white/10 bg-slate-900 p-5">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-400">{s.label}</span>
                        <Icon className="h-4 w-4 text-violet-400" />
                      </div>
                      <div className="mt-3 flex items-end justify-between gap-2">
                        <p className="text-2xl font-bold">{s.value}</p>
                        <Sparkline data={s.spark} />
                      </div>
                      <span className={`mt-2 inline-flex items-center gap-1 text-xs ${s.up ? 'text-emerald-400' : 'text-rose-400'}`}>{s.up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}{s.change}</span>
                    </div>
                  )
                })}
              </div>

              <div className="mt-6 grid gap-4 lg:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-slate-900 p-5 lg:col-span-2">
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="font-semibold">Revenue overview</h2>
                    <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs text-emerald-300">+12.5% this year</span>
                  </div>
                  <div className="h-44"><BarChart data={SALES} className="h-full" /></div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-900 p-5">
                  <h2 className="flex items-center gap-2 font-semibold"><Activity className="h-4 w-4 text-violet-400" /> Recent activity</h2>
                  <ul className="mt-4 space-y-4">
                    {ACTIVITY.map((a, i) => (
                      <li key={i} className="flex gap-3">
                        <span className={`mt-1.5 h-2 w-2 flex-shrink-0 rounded-full ${a.color}`} />
                        <div className="text-sm"><span className="font-medium">{a.user}</span> <span className="text-slate-400">{a.action}</span><p className="text-xs text-slate-500">{a.time}</p></div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 grid gap-4 lg:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-slate-900 p-5 lg:col-span-2">
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="font-semibold">Traffic sources</h2>
                    <span className="text-xs text-slate-400">Last 12 months</span>
                  </div>
                  <div className="h-32"><BarChart data={TRAFFIC} className="h-full" /></div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-900 p-5">
                  <h2 className="font-semibold">Channels</h2>
                  <ul className="mt-4 space-y-3">
                    {CHANNELS.map((c) => (
                      <li key={c.name}>
                        <div className="mb-1 flex justify-between text-xs text-slate-400"><span>{c.name}</span><span>{c.value}%</span></div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10"><div className={`h-full rounded-full ${c.color}`} style={{ width: `${c.value}%` }} /></div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </>
          )}

          {tab === 'users' && (
            <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-slate-900">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-white/10 text-slate-400">
                  <tr><th className="px-5 py-3">Name</th><th className="px-5 py-3">Email</th><th className="px-5 py-3">Role</th><th className="px-5 py-3">Status</th><th className="px-5 py-3">Action</th></tr>
                </thead>
                <tbody>
                  {USERS.map((u) => (
                    <tr key={u.email} className="border-b border-white/5 last:border-0">
                      <td className="px-5 py-3 font-medium">{u.name}</td>
                      <td className="px-5 py-3 text-slate-400">{u.email}</td>
                      <td className="px-5 py-3">{u.role}</td>
                      <td className="px-5 py-3"><span className={`rounded-full px-2 py-0.5 text-xs ${u.status === 'Active' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'}`}>{u.status}</span></td>
                      <td className="px-5 py-3"><button className="text-xs text-violet-300 hover:text-violet-200">Edit</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'analytics' && (
            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-slate-900 p-5">
                <div className="mb-4 flex items-center justify-between"><h2 className="font-semibold">Monthly revenue</h2><Filter className="h-4 w-4 text-slate-400" /></div>
                <div className="h-48"><BarChart data={SALES} className="h-full" /></div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-900 p-5">
                <div className="mb-4 flex items-center justify-between"><h2 className="font-semibold">Traffic</h2><Filter className="h-4 w-4 text-slate-400" /></div>
                <div className="h-48"><BarChart data={TRAFFIC} className="h-full" /></div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-900 p-5 lg:col-span-2">
                <h2 className="font-semibold">Channel breakdown</h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {CHANNELS.map((c) => (
                    <li key={c.name}>
                      <div className="mb-1 flex justify-between text-xs text-slate-400"><span>{c.name}</span><span>{c.value}%</span></div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10"><div className={`h-full rounded-full ${c.color}`} style={{ width: `${c.value}%` }} /></div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {tab === 'orders' && (
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {['#1024', '#1025', '#1026'].map((id, i) => (
                <div key={id} className="rounded-2xl border border-white/10 bg-slate-900 p-5">
                  <div className="flex items-center justify-between"><span className="font-semibold">{id}</span><ArrowUpRight className="h-4 w-4 text-slate-400" /></div>
                  <p className="mt-2 text-sm text-slate-400">$[120, 89, 240][i]</p>
                  <span className="mt-3 inline-block rounded-full bg-violet-500/20 px-2 py-0.5 text-xs text-violet-300">Processing</span>
                </div>
              ))}
            </div>
          )}

          {tab === 'settings' && (
            <div className="mt-6 max-w-lg space-y-4 rounded-2xl border border-white/10 bg-slate-900 p-5">
              <div><label className="text-sm text-slate-300">Workspace name</label><input defaultValue="Pulse" className="mt-1 w-full rounded-lg border border-white/15 bg-slate-950 px-3 py-2 text-sm outline-none focus:border-violet-400" /></div>
              <div><label className="text-sm text-slate-300">Notifications</label><div className="mt-2 flex items-center gap-2 text-sm text-slate-400"><input type="checkbox" defaultChecked /> Email me weekly reports</div></div>
              <button className="rounded-lg bg-violet-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-400">Save changes</button>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
