import { useState } from 'react'
import { COMMISSION, usePortal } from './PortalContext'
import { Badge, Card, Chart, DataTable, Field, Grid, Modal, PageBar, Stat, money, stars } from './ui'

/* Platform reports */
export function Reports() {
  const { s } = usePortal()
  const total = s.payouts.reduce((a, p) => a + p.gross, 0)
  const byCat = Object.entries(s.products.reduce((m, p) => ({ ...m, [p.category]: (m[p.category] || 0) + p.sold * p.price }), {}))
    .map(([category, sales]) => ({ category, sales })).sort((a, b) => b.sales - a.sales)
  return (
    <>
      <Grid>
        <Stat label="Total sales" value={money(total)} /><Stat label="Commission earned" value={money(total * COMMISSION)} />
        <Stat label="Active sellers" value={s.sellers.filter((x) => x.status === 'approved').length} /><Stat label="Pending approvals" value={s.sellers.filter((x) => x.status === 'pending').length} />
      </Grid>
      <Grid cols={2}>
        <Card title="Platform revenue this week"><Chart data={s.weekly.map((w) => ({ ...w, revenue: w.revenue * 3 }))} k="revenue" line /></Card>
        <Card title="Top categories by sales"><Chart data={byCat} k="sales" x="category" /></Card>
      </Grid>
    </>
  )
}

/* Seller approval */
export function Sellers() {
  const { s, d } = usePortal()
  const set = (id, status) => d({ type: 'sellerStatus', p: { id, status } })
  return (
    <Card>
      <DataTable heads={['Store', 'Owner', 'Email', 'Applied', 'Status', 'Action']}
        rows={s.sellers.map((x) => [<b>{x.name}</b>, x.owner, x.email, x.date, <Badge s={x.status} />,
          x.status === 'pending' ? <div className="pt-row"><button className="pt-btn ok sm" onClick={() => set(x.id, 'approved')}>Approve</button><button className="pt-btn er sm" onClick={() => set(x.id, 'rejected')}>Reject</button></div> : '—'])} />
    </Card>
  )
}

/* Category management */
export function Categories() {
  const { s, d } = usePortal()
  const [m, setM] = useState(null)
  return (
    <>
      <PageBar left={`${s.categories.length} categories`}><button className="pt-btn" onClick={() => setM({ index: null, name: '' })}>+ Add category</button></PageBar>
      <Card>
        <DataTable heads={['Category', 'Products', 'Action']}
          rows={s.categories.map((c, i) => [<b>{c}</b>, s.products.filter((p) => p.category === c).length,
            <div className="pt-row"><button className="pt-btn ghost sm" onClick={() => setM({ index: i, name: c })}>Rename</button><button className="pt-btn er sm" onClick={() => window.confirm('Delete this category?') && d({ type: 'delCat', p: i })}>Delete</button></div>])} />
      </Card>
      {m && (
        <Modal title={m.index == null ? 'Add category' : 'Rename category'} onClose={() => setM(null)} onSubmit={() => { d({ type: 'saveCat', p: m }); setM(null) }}>
          <Field label="Category name" value={m.name} onChange={(e) => setM({ ...m, name: e.target.value })} required />
        </Modal>
      )}
    </>
  )
}

/* User management */
export function Users() {
  const { s, d } = usePortal()
  return (
    <Card>
      <DataTable heads={['Name', 'Email', 'Role', 'Status', 'Action']}
        rows={s.users.map((u) => [<b>{u.name}</b>, u.email, <span style={{ textTransform: 'capitalize' }}>{u.role}</span>, <Badge s={u.blocked ? 'blocked' : 'active'} />,
          <button className={`pt-btn sm ${u.blocked ? 'ok' : 'er'}`} onClick={() => d({ type: 'block', p: u.id })}>{u.blocked ? 'Unblock' : 'Block'}</button>])} />
    </Card>
  )
}

/* Review moderation */
export function Moderation() {
  const { s, d } = usePortal()
  const name = (id) => s.sellers.find((x) => x.id === id)?.name
  return (
    <Card>
      <DataTable heads={['Product', 'Seller', 'Buyer', 'Rating', 'Review', 'Status', 'Action']}
        rows={s.reviews.map((r) => [r.product, name(r.sellerId), r.user, <span style={{ color: '#f59e0b' }}>{stars(r.rating)}</span>, r.text, <Badge s={r.status} />,
          <div className="pt-row">{r.status === 'pending' && <button className="pt-btn ok sm" onClick={() => d({ type: 'approveReview', p: r.id })}>Approve</button>}<button className="pt-btn er sm" onClick={() => d({ type: 'delReview', p: r.id })}>Remove</button></div>])} />
    </Card>
  )
}

/* Payout view */
export function AdminPayouts() {
  const { s, d } = usePortal()
  const name = (id) => s.sellers.find((x) => x.id === id)?.name
  return (
    <Card>
      <DataTable heads={['Seller', 'Period', 'Gross', 'Commission', 'Net payout', 'Status', 'Action']}
        rows={s.payouts.map((p) => [<b>{name(p.sellerId)}</b>, p.period, money(p.gross), money(p.gross * COMMISSION), money(p.gross * (1 - COMMISSION)), <Badge s={p.paid ? 'paid' : 'pending'} />,
          p.paid ? '—' : <button className="pt-btn ok sm" onClick={() => d({ type: 'markPaid', p: p.id })}>Mark paid</button>])} />
    </Card>
  )
}
