import { Link } from 'react-router-dom'

const HERO = 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1800&q=70'
const roles = [
  ['🛒', 'Buyers', 'Fast search with autocomplete, filters and sorting. Persistent cart, secure Razorpay checkout, order tracking, emailed invoices and verified reviews.'],
  ['🏪', 'Sellers', 'Run your own store: products with variants, stock, orders, coupons, sales analytics, commission and payout ledger.'],
  ['🛡️', 'Admins', 'Approve sellers, manage categories and users, moderate reviews, and watch platform-wide reports and settlements.'],
]
const features = [
  ['🔐', 'Role-based auth & seller onboarding'], ['📦', 'Catalog with variants & Cloudinary images'], ['🔎', 'Smart search, filters & sorting'],
  ['🧠', 'Recommendations: "customers also bought"'], ['💳', 'Razorpay payments with webhooks'], ['🧾', 'Order lifecycle & PDF invoices'],
  ['🏷️', 'Coupons with limits and expiry'], ['💰', 'Commission & settlement ledger'], ['⭐', 'Verified reviews with moderation'],
  ['⚡', 'Redis caching for speed'], ['📈', 'k6 load-tested performance'], ['📊', 'Sales analytics dashboards'],
]
const steps = ['Seller registers and applies', 'Admin reviews and approves', 'Seller lists products & coupons', 'Buyers search, pay and track orders', 'Seller ships, payouts are settled']
const stack = ['React', 'Node.js', 'Express', 'MongoDB', 'Redis', 'Razorpay', 'Cloudinary', 'Docker', 'GitHub Actions', 'Nginx']

export default function Landing() {
  return (
    <div>
      <div className="pt-top">
        <b>🛍️ ShopEase</b>
        <nav>
          <a className="hide" href="#about">About</a><a className="hide" href="#features">Features</a><a className="hide" href="#how">How it works</a>
          <Link className="hide" to="/">Store</Link>
          <Link to="/portal/login" className="pt-btn outw">Login</Link>
          <Link to="/portal/register" className="pt-btn white">Register</Link>
        </nav>
      </div>
      <section className="pt-hero" style={{ backgroundImage: `linear-gradient(120deg,rgba(26,26,36,.92),rgba(200,16,46,.72)),url(${HERO})` }}>
        <div>
          <span className="pt-pill">Seller &amp; Admin portal</span>
          <h1>Sell smarter. Shop faster. Scale without slowing down.</h1>
          <p>ShopEase lets small sellers open their own online store, helps buyers find the right product with smart search and recommendations, and stays fast even during sale-day traffic spikes.</p>
          <div className="pt-cta-row">
            <Link to="/portal/register" className="pt-btn white lg">Become a seller</Link>
            <Link to="/portal/login" className="pt-btn outw lg">Login to dashboard</Link>
          </div>
        </div>
      </section>
      <section id="about" className="pt-sec">
        <h2>About the platform</h2>
        <p>Small sellers lack an affordable way to sell online, and buyers struggle to find relevant products among thousands of listings. Many marketplaces also slow down or fail during sales. ShopEase solves this with independent seller stores, fast indexed search, behaviour-based recommendations, secure payments and Redis caching proven by load tests.</p>
        <div className="pt-cards">{roles.map(([i, t, d]) => <div key={t} className="pt-card"><div className="ic">{i}</div><h3>For {t}</h3><p>{d}</p></div>)}</div>
      </section>
      <div className="pt-white" id="features"><section className="pt-sec">
        <h2>Features</h2>
        <div className="pt-cards">{features.map(([i, t]) => <div key={t} className="pt-feat"><span>{i}</span>{t}</div>)}</div>
      </section></div>
      <section id="how" className="pt-sec">
        <h2>How it works</h2>
        <div className="pt-steps">{steps.map((t, i) => <div key={t} className="pt-card pt-step"><i>{i + 1}</i>{t}</div>)}</div>
        <h3 style={{ marginTop: 36 }}>Built with</h3>
        <div className="pt-tags">{stack.map((t) => <span key={t}>{t}</span>)}</div>
      </section>
      <section className="pt-cta"><h2>Ready to open your store?</h2><p>Apply as a seller today. Admin approval usually takes minutes.</p><Link to="/portal/register" className="pt-btn white lg">Get started</Link></section>
      <div className="pt-foot">© 2026 ShopEase · Weintern Major Project, Team 4</div>
    </div>
  )
}
