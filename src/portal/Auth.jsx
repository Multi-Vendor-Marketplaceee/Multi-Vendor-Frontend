import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { authenticate, usePortal } from './PortalContext'
import { Field } from './ui'

const BG = 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=1600&q=70'

export default function Auth({ mode }) {
  const { s, d } = usePortal()
  const nav = useNavigate()
  const [role, setRole] = useState('seller')
  const [err, setErr] = useState('')
  const reg = mode === 'register'
  if (s.user) return <Navigate to={s.user.role === 'admin' ? '/portal/admin' : '/portal/seller'} replace />

  const submit = (e) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.target))
    const error = authenticate(s, d, mode, role, f)
    if (error) setErr(error)
    else nav(role === 'admin' ? '/portal/admin' : '/portal/seller')
  }
  return (
    <div className="pt-auth">
      <div className="pt-aleft" style={{ backgroundImage: `linear-gradient(135deg,rgba(26,26,36,.93),rgba(200,16,46,.78)),url(${BG})` }}>
        <Link to="/portal" style={{ fontSize: 24, fontWeight: 800 }}>🛍️ ShopEase</Link>
        <div><h1>Run your store.<br />Manage the marketplace.</h1><p style={{ opacity: .9, maxWidth: 420 }}>One portal for sellers and admins: products, orders, coupons, analytics and payouts.</p></div>
        <ul><li>📦 Variants, stock and image uploads</li><li>📊 Live analytics and low-stock alerts</li><li>🛡️ Seller approval and review moderation</li></ul>
      </div>
      <div className="pt-aright">
        <form className="pt-box" onSubmit={submit}>
          <div className="pt-seg">{['seller', 'admin'].map((r) => <button type="button" key={r} className={role === r ? 'on' : ''} onClick={() => { setRole(r); setErr('') }}>{r}</button>)}</div>
          <h2>{reg ? 'Create account' : 'Welcome back'}</h2>
          <p>{reg ? (role === 'seller' ? 'Apply to sell on ShopEase' : 'Admin access needs an invite code') : `Sign in to the ${role} portal`}</p>
          {reg && <Field label="Full name" name="name" required />}
          {reg && role === 'seller' && <Field label="Store name" name="store" required />}
          <Field key={role + mode} label="Email" name="email" type="email" required defaultValue={reg ? '' : role === 'admin' ? 'admin@demo.com' : 'seller@demo.com'} />
          <Field label="Password" name="password" type="password" required minLength={4} defaultValue={reg ? '' : 'demo1234'} />
          {reg && role === 'admin' && <Field label="Invite code" name="code" placeholder="Demo: ADMIN123" required />}
          {err && <div className="pt-err">{err}</div>}
          <button className="pt-btn w">{reg ? (role === 'seller' ? 'Submit application' : 'Create admin account') : 'Sign in'}</button>
          <div className="pt-sw">{reg ? 'Already have an account?' : 'New here?'} <Link to={reg ? '/portal/login' : '/portal/register'} onClick={() => setErr('')}>{reg ? 'Sign in' : 'Register'}</Link></div>
        </form>
      </div>
    </div>
  )
}
