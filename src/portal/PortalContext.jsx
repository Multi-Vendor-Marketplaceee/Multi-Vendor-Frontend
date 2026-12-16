import { createContext, useContext, useEffect, useReducer } from 'react'
import { seed } from './data'

export const COMMISSION = 0.1
const KEY = 'shopease-portal' // separate from the buyer side's localStorage keys
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || seed } catch { return seed } }
const upsert = (l, i) => (l.some((x) => x.id === i.id) ? l.map((x) => (x.id === i.id ? i : x)) : [...l, i])

function reducer(s, { type, p }) {
  switch (type) {
    case 'login': return { ...s, user: p }
    case 'logout': return { ...s, user: null }
    case 'addSeller': return { ...s, sellers: [...s.sellers, p] }
    case 'sellerStatus': return { ...s, sellers: s.sellers.map((x) => (x.id === p.id ? { ...x, status: p.status } : x)) }
    case 'saveProduct': return { ...s, products: upsert(s.products, p) }
    case 'delProduct': return { ...s, products: s.products.filter((x) => x.id !== p) }
    case 'orderStatus': return { ...s, orders: s.orders.map((o) => (o.id === p.id ? { ...o, status: p.status } : o)) }
    case 'addCoupon': return { ...s, coupons: [...s.coupons, p] }
    case 'markPaid': return { ...s, payouts: s.payouts.map((x) => (x.id === p ? { ...x, paid: true } : x)) }
    case 'saveCat': return { ...s, categories: p.index == null ? [...s.categories, p.name] : s.categories.map((c, i) => (i === p.index ? p.name : c)) }
    case 'delCat': return { ...s, categories: s.categories.filter((_, i) => i !== p) }
    case 'block': return { ...s, users: s.users.map((u) => (u.id === p ? { ...u, blocked: !u.blocked } : u)) }
    case 'approveReview': return { ...s, reviews: s.reviews.map((r) => (r.id === p ? { ...r, status: 'approved' } : r)) }
    case 'delReview': return { ...s, reviews: s.reviews.filter((r) => r.id !== p) }
    case 'reset': return seed
    default: return s
  }
}

const Ctx = createContext(null)
export function PortalProvider({ children }) {
  const [s, d] = useReducer(reducer, undefined, load)
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(s)) } catch { /* ignore */ } }, [s])
  return <Ctx.Provider value={{ s, d }}>{children}</Ctx.Provider>
}
export const usePortal = () => useContext(Ctx)
export const useMe = () => { const { s } = usePortal(); return s.sellers.find((x) => x.email === s.user?.email) }
export const useMine = (key) => { const { s } = usePortal(); const me = useMe(); return s[key].filter((x) => x.sellerId === me?.id) }

// Demo auth. Replace with POST /api/auth/login and /register when the backend is ready.
export function authenticate(s, d, mode, role, f) {
  const go = (name) => d({ type: 'login', p: { role, name, email: f.email } })
  if (mode === 'register') {
    if (role === 'admin') {
      if (f.code !== 'ADMIN123') return 'Invalid invite code (demo code: ADMIN123)'
      go(f.name)
    } else {
      if (s.sellers.some((x) => x.email === f.email)) return 'This email is already registered'
      d({ type: 'addSeller', p: { id: Date.now(), name: f.store, owner: f.name, email: f.email, status: 'pending', date: new Date().toISOString().slice(0, 10) } })
      go(f.name)
    }
  } else if (role === 'admin') {
    if (f.email !== 'admin@demo.com') return 'Demo admin email is admin@demo.com'
    go('Admin')
  } else {
    const x = s.sellers.find((v) => v.email === f.email)
    if (!x) return 'No seller found. Use seller@demo.com or register a new store.'
    go(x.owner)
  }
  return null
}
