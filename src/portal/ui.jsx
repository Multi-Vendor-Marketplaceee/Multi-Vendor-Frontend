export const money = (n) => '₹' + Number(n).toLocaleString('en-IN')
export const stars = (n) => '★'.repeat(n) + '☆'.repeat(5 - n)
const tone = { approved: 'g', delivered: 'g', paid: 'g', active: 'g', shipped: 'b', placed: 'y', pending: 'y', rejected: 'r', cancelled: 'r', blocked: 'r', expired: 'r', low: 'r' }

export const Badge = ({ s, children }) => <span className={`pt-badge ${tone[s] || 'b'}`}>{children || s}</span>
export const Stat = ({ label, value }) => <div className="pt-card pt-stat"><small>{label}</small><b>{value}</b></div>
export const Card = ({ title, children, className = '' }) => <div className={`pt-card ${className}`}>{title && <h3>{title}</h3>}{children}</div>
export const Grid = ({ children, cols = 4 }) => <div className={`pt-grid ${cols === 2 ? 'g2' : ''}`}>{children}</div>
export const PageBar = ({ left, children }) => <div className="pt-bar"><span>{left}</span>{children}</div>
export const Field = ({ label, children, ...p }) => <label className="pt-f"><span>{label}</span>{children || <input className="pt-in" {...p} />}</label>

export function DataTable({ heads, rows }) {
  return (
    <div className="pt-tw">
      <table className="pt-table">
        <thead><tr>{heads.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
        <tbody>
          {rows.length === 0 && <tr><td colSpan={heads.length} className="pt-empty">Nothing here yet</td></tr>}
          {rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}
        </tbody>
      </table>
    </div>
  )
}

export function Modal({ title, onClose, onSubmit, children, busy }) {
  return (
    <div className="pt-ov">
      <form className="pt-mod" onSubmit={(e) => { e.preventDefault(); onSubmit() }}>
        <h3>{title}</h3>
        {children}
        <div className="pt-actions">
          <button type="button" className="pt-btn ghost" onClick={onClose}>Cancel</button>
          <button className="pt-btn" disabled={busy}>{busy ? 'Uploading…' : 'Save'}</button>
        </div>
      </form>
    </div>
  )
}

export const Thumb = ({ p }) => (p.image ? <img src={p.image} alt="" className="pt-thumb" /> : <span className="pt-thumb">{p.name[0]}</span>)

// Lightweight SVG chart (no library needed). line=true draws an area line, otherwise bars.
export function Chart({ data, k, x = 'day', line }) {
  const W = 520, H = 220, p = 34
  const max = (Math.max(...data.map((d) => d[k]), 1)) * 1.1
  const bw = (W - p * 2) / data.length
  const top = H - p
  const span = H - p * 1.7
  const pts = data.map((d, i) => [p + bw * i + bw / 2, top - (span * d[k]) / max])
  const path = pts.map((q, i) => `${i ? 'L' : 'M'}${q[0]} ${q[1]}`).join('')
  const short = (v) => (v >= 1000 ? `${Math.round(v / 1000)}k` : Math.round(v))
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="pt-chart">
      {[0, 1, 2, 3].map((i) => {
        const y = top - (span * i) / 3
        return <g key={i}><line x1={p} x2={W - p} y1={y} y2={y} stroke="#e5e7eb" /><text x={p - 6} y={y + 4} fontSize="10" textAnchor="end" fill="#6b7280">{short((max * i) / 3)}</text></g>
      })}
      {line ? (
        <>
          <path d={`${path}L${pts.at(-1)[0]} ${top}L${pts[0][0]} ${top}Z`} fill="#c8102e" opacity=".12" />
          <path d={path} fill="none" stroke="#c8102e" strokeWidth="3" />
          {pts.map((q, i) => <circle key={i} cx={q[0]} cy={q[1]} r="4" fill="#c8102e"><title>{data[i][x]}: {data[i][k]}</title></circle>)}
        </>
      ) : pts.map((q, i) => <rect key={i} x={q[0] - bw * 0.3} y={q[1]} width={bw * 0.6} height={top - q[1]} rx="5" fill="#c8102e"><title>{data[i][x]}: {data[i][k]}</title></rect>)}
      {data.map((d, i) => <text key={i} x={pts[i][0]} y={H - 10} fontSize="11" textAnchor="middle" fill="#6b7280">{String(d[x]).slice(0, 8)}</text>)}
    </svg>
  )
}
