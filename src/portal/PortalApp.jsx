import { Navigate, Route, Routes } from 'react-router-dom'
import { useMe, usePortal } from './PortalContext'
import Layout from './Layout'
import Landing from './Landing'
import Auth from './Auth'
import { ApplicationStatus, Coupons, Orders, Overview, Products, SellerPayouts, SellerReviews } from './SellerPages'
import { AdminPayouts, Categories, Moderation, Reports, Sellers, Users } from './AdminPages'
import './portal.css'

const P = '/portal'
const sellerMenu = [[`${P}/seller`, '📊', 'Overview', true], [`${P}/seller/products`, '📦', 'Products'], [`${P}/seller/orders`, '🧾', 'Orders'], [`${P}/seller/coupons`, '🏷️', 'Coupons'], [`${P}/seller/payouts`, '💰', 'Payouts'], [`${P}/seller/reviews`, '⭐', 'Reviews']]
const adminMenu = [[`${P}/admin`, '📈', 'Reports', true], [`${P}/admin/sellers`, '🏪', 'Seller approval'], [`${P}/admin/categories`, '🗂️', 'Categories'], [`${P}/admin/users`, '👥', 'Users'], [`${P}/admin/reviews`, '🛡️', 'Review moderation'], [`${P}/admin/payouts`, '💳', 'Payouts']]

function Guard({ role, children }) {
  const { s } = usePortal()
  if (!s.user) return <Navigate to={`${P}/login`} replace />
  if (s.user.role !== role) return <Navigate to={`${P}/${s.user.role}`} replace />
  return children
}

// Sellers who are not approved only see their application status
function SellerArea() {
  const me = useMe()
  if (me?.status === 'approved') return <Layout menu={sellerMenu} title="Seller Portal" />
  return <Layout menu={sellerMenu.slice(0, 1)} title="Seller Portal" locked={<ApplicationStatus />} />
}

export default function PortalApp() {
  return (
    <div className="pt">
      <Routes>
        <Route index element={<Landing />} />
        <Route path="login" element={<Auth mode="login" />} />
        <Route path="register" element={<Auth mode="register" />} />
        <Route path="seller" element={<Guard role="seller"><SellerArea /></Guard>}>
          <Route index element={<Overview />} />
          <Route path="products" element={<Products />} />
          <Route path="orders" element={<Orders />} />
          <Route path="coupons" element={<Coupons />} />
          <Route path="payouts" element={<SellerPayouts />} />
          <Route path="reviews" element={<SellerReviews />} />
        </Route>
        <Route path="admin" element={<Guard role="admin"><Layout menu={adminMenu} title="Admin Portal" /></Guard>}>
          <Route index element={<Reports />} />
          <Route path="sellers" element={<Sellers />} />
          <Route path="categories" element={<Categories />} />
          <Route path="users" element={<Users />} />
          <Route path="reviews" element={<Moderation />} />
          <Route path="payouts" element={<AdminPayouts />} />
        </Route>
        <Route path="*" element={<Navigate to={P} replace />} />
      </Routes>
    </div>
  )
}
