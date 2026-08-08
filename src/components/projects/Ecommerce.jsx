import { useMemo, useState } from 'react'
import { Search, ShoppingCart, Star, Heart, Menu, X, Plus, Minus, Trash2, Truck, ShieldCheck, RotateCcw, Filter, Zap } from 'lucide-react'

const PRODUCTS = [
  { id: 1, name: 'Aero Wireless Headphones', category: 'Audio', price: 89, old: 119, rating: 4.6, sold: 320, img: 'from-sky-500/30 to-indigo-500/20', tag: 'Bestseller' },
  { id: 2, name: 'Lumen Mechanical Keyboard', category: 'Accessories', price: 64, old: 79, rating: 4.8, sold: 540, img: 'from-emerald-500/30 to-teal-500/20', tag: 'Top rated' },
  { id: 3, name: 'Pulse Smart Watch', category: 'Wearables', price: 129, old: 159, rating: 4.4, sold: 210, img: 'from-violet-500/30 to-purple-500/20', tag: 'New' },
  { id: 4, name: 'Nova USB-C Hub', category: 'Accessories', price: 29, old: 39, rating: 4.3, sold: 880, img: 'from-amber-500/30 to-orange-500/20', tag: 'Sale' },
  { id: 5, name: 'Echo Bluetooth Speaker', category: 'Audio', price: 49, old: 65, rating: 4.5, sold: 430, img: 'from-rose-500/30 to-pink-500/20', tag: 'Sale' },
  { id: 6, name: 'Vision 4K Webcam', category: 'Video', price: 99, old: 129, rating: 4.7, sold: 190, img: 'from-cyan-500/30 to-blue-500/20', tag: 'New' },
]

const CATEGORIES = ['All', 'Audio', 'Accessories', 'Wearables', 'Video']
const DEALS = ['Free shipping over $50', 'Extra 10% off with code WAVE10', '30-day easy returns']

export default function Ecommerce() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('popular')
  const [cart, setCart] = useState([])
  const [menu, setMenu] = useState(false)
  const [toast, setToast] = useState('')

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter(
      (p) => (category === 'All' || p.category === category) && p.name.toLowerCase().includes(query.toLowerCase())
    )
    if (sort === 'price-low') list = [...list].sort((a, b) => a.price - b.price)
    if (sort === 'price-high') list = [...list].sort((a, b) => b.price - a.price)
    if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating)
    return list
  }, [query, category, sort])

  const addToCart = (p) => {
    setCart((c) => {
      const found = c.find((i) => i.id === p.id)
      if (found) return c.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i))
      return [...c, { ...p, qty: 1 }]
    })
    setToast(`${p.name} added to cart`)
    setTimeout(() => setToast(''), 1600)
  }

  const changeQty = (id, d) => setCart((c) => c.map((i) => (i.id === id ? { ...i, qty: i.qty + d } : i)).filter((i) => i.qty > 0))
  const remove = (id) => setCart((c) => c.filter((i) => i.id !== id))
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0)
  const count = cart.reduce((s, i) => s + i.qty, 0)

  return (
    <div className="min-h-full bg-slate-950 text-slate-100">
      <div className="bg-gradient-to-r from-emerald-500/15 to-teal-500/10">
        <div className="mx-auto flex max-w-6xl items-center justify-center gap-6 overflow-hidden px-6 py-2 text-xs text-slate-300">
          {DEALS.map((d) => (<span key={d} className="flex items-center gap-1.5"><Zap className="h-3 w-3 text-emerald-400" /> {d}</span>))}
        </div>
      </div>

      <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2 font-bold text-lg">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 text-slate-900">S</span>
            ShopWave
          </div>
          <nav className="hidden gap-8 text-sm text-slate-300 md:flex">
            <a href="#" className="transition hover:text-white">Shop</a>
            <a href="#" className="transition hover:text-white">Categories</a>
            <a href="#" className="transition hover:text-white">Deals</a>
            <a href="#" className="transition hover:text-white">Support</a>
          </nav>
          <div className="flex items-center gap-3">
            <button className="relative" aria-label="Cart" onClick={() => setMenu((v) => !v)}>
              <ShoppingCart className="h-5 w-5" />
              {count > 0 && (<span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-400 text-[10px] font-bold text-slate-900">{count}</span>)}
            </button>
            <button className="md:hidden" onClick={() => setMenu((v) => !v)} aria-label="Menu">{menu ? <X /> : <Menu />}</button>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-emerald-500/15 to-teal-500/5">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-16 md:flex-row md:items-center">
          <div className="flex-1">
            <span className="inline-flex rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-emerald-300">Summer sale • up to 40% off</span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">Tech that keeps up with you</h1>
            <p className="mt-4 max-w-md text-slate-300">Discover premium accessories engineered for performance and everyday style.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button className="rounded-lg bg-emerald-400 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-emerald-300">Shop the sale</button>
              <button className="rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">Browse categories</button>
            </div>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-slate-300">
              <span className="flex items-center gap-2"><Truck className="h-4 w-4 text-emerald-400" /> Free shipping</span>
              <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-emerald-400" /> 2-year warranty</span>
              <span className="flex items-center gap-2"><RotateCcw className="h-4 w-4 text-emerald-400" /> 30-day returns</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 md:w-80">
            {PRODUCTS.slice(0, 4).map((p) => (
              <div key={p.id} className={`flex h-28 items-center justify-center rounded-2xl bg-gradient-to-br ${p.img} text-3xl font-black text-white/80`}>{p.name[0]}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold">All products</h2>
            <p className="text-sm text-slate-400">{filtered.length} items</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products..." className="w-full rounded-lg border border-white/15 bg-slate-900 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-emerald-400" />
            </div>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-lg border border-white/15 bg-slate-900 px-3 py-2.5 text-sm outline-none focus:border-emerald-400">
              <option value="popular">Sort: Popular</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top rated</option>
            </select>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button key={c} onClick={() => setCategory(c)} className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${category === c ? 'bg-emerald-400 text-slate-900' : 'border border-white/15 text-slate-300 hover:bg-white/10'}`}>{c}</button>
          ))}
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <div key={p.id} className="group rounded-2xl border border-white/10 bg-slate-900 p-4 transition hover:-translate-y-1 hover:border-emerald-400/40">
              <div className={`relative mb-4 flex h-40 items-center justify-center rounded-xl bg-gradient-to-br ${p.img}`}>
                <span className="absolute left-3 top-3 rounded-full bg-slate-950/60 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">{p.tag}</span>
                <span className="absolute left-3 top-9 rounded-full bg-rose-500/80 px-2 py-0.5 text-[10px] font-semibold text-white">-{Math.round((1 - p.price / p.old) * 100)}%</span>
                <button className="absolute right-3 top-3 rounded-full bg-slate-950/60 p-1.5 transition hover:bg-slate-950"><Heart className="h-4 w-4 text-rose-400" /></button>
                <span className="text-4xl font-black text-white/80">{p.name[0]}</span>
                <button onClick={() => addToCart(p)} className="absolute bottom-3 left-1/2 -translate-x-1/2 translate-y-3 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-slate-900 opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">Add to cart</button>
              </div>
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{p.name}</h3>
                <span className="flex items-center gap-1 text-xs text-amber-400"><Star className="h-3.5 w-3.5 fill-current" /> {p.rating}</span>
              </div>
              <p className="mt-1 text-xs text-slate-400">{p.sold}+ sold • {p.category}</p>
              <div className="mt-4 flex items-end justify-between">
                <div><span className="text-lg font-bold">${p.price}</span><span className="ml-2 text-sm text-slate-500 line-through">${p.old}</span></div>
                <button onClick={() => addToCart(p)} className="inline-flex items-center gap-1 rounded-lg bg-emerald-400 px-3 py-2 text-sm font-semibold text-slate-900 transition hover:bg-emerald-300"><Plus className="h-4 w-4" /> Add</button>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (<p className="col-span-full text-center text-slate-400">No products found.</p>)}
        </div>
      </section>

      {menu && (
        <div className="fixed inset-0 z-40 flex justify-end bg-black/50" onClick={() => setMenu(false)}>
          <div className="h-full w-80 max-w-[85%] overflow-y-auto border-l border-white/10 bg-slate-900 p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">Your Cart</h2>
              <button onClick={() => setMenu(false)} aria-label="Close"><X /></button>
            </div>
            {cart.length === 0 ? (
              <p className="mt-6 text-sm text-slate-400">Your cart is empty. Add some products!</p>
            ) : (
              <div className="mt-4 space-y-3">
                {cart.map((i) => (
                  <div key={i.id} className="flex items-center gap-3 rounded-lg border border-white/10 p-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded bg-gradient-to-br ${i.img} text-sm font-bold`}>{i.name[0]}</div>
                    <div className="flex-1"><p className="text-sm font-medium">{i.name}</p><p className="text-xs text-slate-400">${i.price}</p></div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => changeQty(i.id, -1)} className="rounded bg-white/10 p-1"><Minus className="h-3 w-3" /></button>
                      <span className="text-sm">{i.qty}</span>
                      <button onClick={() => changeQty(i.id, 1)} className="rounded bg-white/10 p-1"><Plus className="h-3 w-3" /></button>
                    </div>
                    <button onClick={() => remove(i.id)} className="text-rose-400"><Trash2 className="h-4 w-4" /></button>
                  </div>
                ))}
                <div className="border-t border-white/10 pt-3">
                  <div className="flex justify-between font-bold"><span>Total</span><span>${total}</span></div>
                  <button className="mt-3 w-full rounded-lg bg-emerald-400 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-emerald-300">Checkout</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {toast && (<div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-lg bg-emerald-400 px-4 py-2 text-sm font-semibold text-slate-900 shadow-lg">{toast}</div>)}

      <footer className="border-t border-white/10 px-6 py-10 text-center text-sm text-slate-500">© 2026 ShopWave. Demo project built with React + Tailwind CSS.</footer>
    </div>
  )
}
