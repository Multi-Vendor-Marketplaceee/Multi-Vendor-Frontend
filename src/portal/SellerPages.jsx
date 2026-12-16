import { useState } from 'react'
import { COMMISSION, useMe, useMine, usePortal } from './PortalContext'
import { uploadImage } from './cloudinary'
import { Badge, Card, Chart, DataTable, Field, Grid, Modal, PageBar, Stat, Thumb, money, stars } from './ui'

const today = new Date().toISOString().slice(0, 10)

/* Seller application and status */
export function ApplicationStatus() {
  const me = useMe(), { d } = usePortal()
  const info = {
    pending: ['⏳', 'Application under review', `Your store "${me.name}" is waiting for admin approval. You get access to all tools once approved. (Demo: log in as admin to approve.)`],
    rejected: ['❌', 'Application rejected', 'Your application was rejected by the admin. You can re-apply after fixing your details.'],
  }[me.status]
  return (
    <Card className="pt-center">
      <div className="ic">{info[0]}</div><h2>{info[1]}</h2><p>{info[2]}</p><Badge s={me.status} />
      {me.status === 'rejected' && <div style={{ marginTop: 18 }}><button className="pt-btn" onClick={() => d({ type: 'sellerStatus', p: { id: me.id, status: 'pending' } })}>Re-apply</button></div>}
    </Card>
  )
}

/* Sales analytics */
export function Overview() {
  const { s } = usePortal()
  const orders = useMine('orders'), products = useMine('products')
  const revenue = orders.filter((o) => o.status !== 'cancelled').reduce((a, o) => a + o.amount, 0)
  const top = [...products].sort((a, b) => b.sold - a.sold).slice(0, 5)
  const low = products.filter((p) => p.stock < 10)
  return (
    <>
      <Grid><Stat label="Revenue" value={money(revenue)} /><Stat label="Orders" value={orders.length} /><Stat label="Products" value={products.length} /><Stat label="Orders to ship" value={orders.filter((o) => o.status === 'placed').length} /></Grid>
      <Grid cols={2}>
        <Card title="Revenue this week"><Chart data={s.weekly} k="revenue" line /></Card>
        <Card title="Orders this week"><Chart data={s.weekly} k="orders" /></Card>
      </Grid>
      <Grid cols={2}>
        <Card title="Top products">{top.map((p) => <div key={p.id} className="pt-between"><span><Thumb p={p} />{p.name}</span><b>{p.sold} sold</b></div>)}</Card>
        <Card title="⚠️ Low-stock alerts">
          {low.length === 0 && <p>All products are well stocked 🎉</p>}
          {low.map((p) => <div key={p.id} className="pt-between"><span>{p.name}</span><Badge s="low">{p.stock} left</Badge></div>)}
        </Card>
      </Grid>
    </>
  )
}

/* Product management (category, variants, Cloudinary image, stock) */
function ProductModal({ product, onClose }) {
  const { s, d } = usePortal(), me = useMe()
  const [f, setF] = useState(product || { name: '', category: s.categories[0], price: '', stock: '', sizes: '', colors: '', image: '' })
  const [busy, setBusy] = useState(false)
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }))
  const pick = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    setBusy(true)
    try { const url = await uploadImage(file); setF((x) => ({ ...x, image: url })) } finally { setBusy(false) }
  }
  const save = () => { d({ type: 'saveProduct', p: { ...f, id: f.id || Date.now(), sellerId: me.id, price: +f.price, stock: +f.stock, sold: f.sold || 0 } }); onClose() }
  return (
    <Modal title={product ? 'Edit product' : 'Add product'} onClose={onClose} onSubmit={save} busy={busy}>
      <Field label="Name" value={f.name} onChange={set('name')} required />
      <Field label="Category"><select className="pt-in" value={f.category} onChange={set('category')}>{s.categories.map((c) => <option key={c}>{c}</option>)}</select></Field>
      <div className="pt-row"><div style={{ flex: 1 }}><Field label="Price (₹)" type="number" min="1" value={f.price} onChange={set('price')} required /></div><div style={{ flex: 1 }}><Field label="Stock" type="number" min="0" value={f.stock} onChange={set('stock')} required /></div></div>
      <Field label="Sizes (comma separated)" placeholder="S,M,L" value={f.sizes} onChange={set('sizes')} />
      <Field label="Colours (comma separated)" placeholder="Black,Blue" value={f.colors} onChange={set('colors')} />
      <Field label="Image (Cloudinary)"><input type="file" accept="image/*" className="pt-in" onChange={pick} /></Field>
      {f.image && <img src={f.image} alt="preview" className="pt-prev" />}
    </Modal>
  )
}

export function Products() {
  const { d } = usePortal(), products = useMine('products')
  const [edit, setEdit] = useState(null)
  return (
    <>
      <PageBar left={`${products.length} products`}><button className="pt-btn" onClick={() => setEdit({})}>+ Add product</button></PageBar>
      <Card>
        <DataTable heads={['Product', 'Category', 'Variants', 'Price', 'Stock', '']}
          rows={products.map((p) => [<><Thumb p={p} /><b>{p.name}</b></>, p.category, [p.sizes, p.colors].filter(Boolean).join(' | ') || '—', money(p.price),
            p.stock < 10 ? <Badge s="low">{p.stock} low</Badge> : p.stock,
            <div className="pt-row"><button className="pt-btn ghost sm" onClick={() => setEdit(p)}>Edit</button><button className="pt-btn er sm" onClick={() => window.confirm('Delete this product?') && d({ type: 'delProduct', p: p.id })}>Delete</button></div>])} />
      </Card>
      {edit && <ProductModal product={edit.id ? edit : null} onClose={() => setEdit(null)} />}
    </>
  )
}

/* Order management */
export function Orders() {
  const { d } = usePortal(), orders = useMine('orders')
  const [tab, setTab] = useState('all')
  const next = { placed: 'shipped', shipped: 'delivered' }
  const set = (id, status) => d({ type: 'orderStatus', p: { id, status } })
  return (
    <>
      <div className="pt-tabs">{['all', 'placed', 'shipped', 'delivered', 'cancelled'].map((t) => <button key={t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>{t}</button>)}</div>
      <Card>
        <DataTable heads={['Order', 'Buyer', 'Item', 'Amount', 'Date', 'Status', 'Action']}
          rows={orders.filter((o) => tab === 'all' || o.status === tab).map((o) => [o.id, o.buyer, o.item, money(o.amount), o.date, <Badge s={o.status} />,
            next[o.status] ? <div className="pt-row"><button className="pt-btn sm" onClick={() => set(o.id, next[o.status])}>Mark {next[o.status]}</button><button className="pt-btn er sm" onClick={() => set(o.id, 'cancelled')}>Cancel</button></div> : '—'])} />
      </Card>
    </>
  )
}

/* Coupons */
export function Coupons() {
  const { d } = usePortal(), me = useMe(), coupons = useMine('coupons')
  const blank = { code: '', type: 'percent', value: '', limit: '', expiry: '' }
  const [open, setOpen] = useState(false)
  const [f, setF] = useState(blank)
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }))
  const save = () => { d({ type: 'addCoupon', p: { ...f, id: Date.now(), sellerId: me.id, code: f.code.toUpperCase(), value: +f.value, limit: +f.limit, used: 0 } }); setOpen(false); setF(blank) }
  return (
    <>
      <PageBar left={`${coupons.length} coupons`}><button className="pt-btn" onClick={() => setOpen(true)}>+ Create coupon</button></PageBar>
      <Card>
        <DataTable heads={['Code', 'Discount', 'Usage', 'Expiry', 'Status']}
          rows={coupons.map((c) => [<b>{c.code}</b>, c.type === 'percent' ? `${c.value}% off` : `${money(c.value)} off`,
            <div><div className="pt-mini"><i style={{ width: `${Math.min(100, (c.used / c.limit) * 100)}%` }} /></div><small>{c.used}/{c.limit}</small></div>, c.expiry,
            <Badge s={c.expiry < today || c.used >= c.limit ? 'expired' : 'active'} />])} />
      </Card>
      {open && (
        <Modal title="Create coupon" onClose={() => setOpen(false)} onSubmit={save}>
          <Field label="Code" placeholder="SAVE15" value={f.code} onChange={set('code')} required />
          <Field label="Type"><select className="pt-in" value={f.type} onChange={set('type')}><option value="percent">Percentage</option><option value="flat">Flat amount</option></select></Field>
          <Field label="Value" type="number" min="1" value={f.value} onChange={set('value')} required />
          <Field label="Usage limit" type="number" min="1" value={f.limit} onChange={set('limit')} required />
          <Field label="Expiry date" type="date" min={today} value={f.expiry} onChange={set('expiry')} required />
        </Modal>
      )}
    </>
  )
}

/* Payout tracking */
export function SellerPayouts() {
  const payouts = useMine('payouts')
  const comm = (p) => p.gross * COMMISSION, net = (p) => p.gross - comm(p)
  const sum = (fn, l = payouts) => l.reduce((a, p) => a + fn(p), 0)
  return (
    <>
      <Grid><Stat label="Gross sales" value={money(sum((p) => p.gross))} /><Stat label={`Commission (${COMMISSION * 100}%)`} value={money(sum(comm))} /><Stat label="Pending payout" value={money(sum(net, payouts.filter((p) => !p.paid)))} /><Stat label="Paid out" value={money(sum(net, payouts.filter((p) => p.paid)))} /></Grid>
      <Card title="Settlement ledger">
        <DataTable heads={['Period', 'Gross', 'Commission', 'Net payout', 'Status']} rows={payouts.map((p) => [p.period, money(p.gross), `− ${money(comm(p))}`, <b>{money(net(p))}</b>, <Badge s={p.paid ? 'paid' : 'pending'} />])} />
      </Card>
    </>
  )
}

/* Reviews */
export function SellerReviews() {
  const reviews = useMine('reviews').filter((r) => r.status === 'approved')
  const avg = reviews.length ? (reviews.reduce((a, r) => a + r.rating, 0) / reviews.length).toFixed(1) : '–'
  return (
    <>
      <Grid cols={2}><Stat label="Average rating" value={`${avg} ★`} /><Stat label="Reviews" value={reviews.length} /></Grid>
      <Card><DataTable heads={['Product', 'Buyer', 'Rating', 'Review']} rows={reviews.map((r) => [r.product, r.user, <span style={{ color: '#f59e0b' }}>{stars(r.rating)}</span>, r.text])} /></Card>
    </>
  )
}
