// Demo data for the seller/admin portal. Replace with API calls when the backend is ready.
export const seed = {
  user: null,
  categories: ['Electronics', 'Fashion', 'Footwear', 'Accessories', 'Home & Kitchen'],
  sellers: [
    { id: 1, name: 'Aarav Traders', owner: 'Aarav Mehta', email: 'seller@demo.com', status: 'approved', date: '2026-10-12' },
    { id: 2, name: 'Urban Decor', owner: 'Pooja Nair', email: 'pooja@urban.com', status: 'approved', date: '2026-10-20' },
    { id: 3, name: 'FitGear Hub', owner: 'Rohit Das', email: 'rohit@fitgear.com', status: 'pending', date: '2026-12-04' },
    { id: 4, name: 'Glow Naturals', owner: 'Isha Rao', email: 'isha@glow.com', status: 'pending', date: '2026-12-05' },
  ],
  users: [
    { id: 1, name: 'Riya Sharma', email: 'riya@mail.com', role: 'buyer', blocked: false },
    { id: 2, name: 'Karan Patel', email: 'karan@mail.com', role: 'buyer', blocked: false },
    { id: 3, name: 'Spam Account', email: 'spam@x.com', role: 'buyer', blocked: true },
    { id: 4, name: 'Aarav Mehta', email: 'seller@demo.com', role: 'seller', blocked: false },
  ],
  products: [
    { id: 1, sellerId: 1, name: 'Wireless Headphones', category: 'Electronics', price: 1499, stock: 25, sizes: '', colors: 'Black,Blue', image: '', sold: 96 },
    { id: 2, sellerId: 1, name: 'Cotton Kurta', category: 'Fashion', price: 899, stock: 42, sizes: 'S,M,L,XL', colors: 'White,Blue', image: '', sold: 120 },
    { id: 3, sellerId: 1, name: 'Running Shoes', category: 'Footwear', price: 2199, stock: 6, sizes: '7,8,9,10', colors: 'Grey', image: '', sold: 74 },
    { id: 4, sellerId: 1, name: 'Leather Wallet', category: 'Accessories', price: 699, stock: 4, sizes: '', colors: 'Brown', image: '', sold: 58 },
    { id: 5, sellerId: 1, name: 'Ceramic Mug Set', category: 'Home & Kitchen', price: 649, stock: 60, sizes: '', colors: 'Cream', image: '', sold: 51 },
  ],
  orders: [
    { id: '#1042', sellerId: 1, buyer: 'Riya S.', item: 'Wireless Headphones (Black)', amount: 1499, status: 'placed', date: '2026-12-05' },
    { id: '#1041', sellerId: 1, buyer: 'Karan P.', item: 'Cotton Kurta (M, Blue)', amount: 899, status: 'placed', date: '2026-12-05' },
    { id: '#1039', sellerId: 1, buyer: 'Neha D.', item: 'Running Shoes (9)', amount: 2199, status: 'shipped', date: '2026-12-04' },
    { id: '#1036', sellerId: 1, buyer: 'Imran K.', item: 'Ceramic Mug Set', amount: 649, status: 'delivered', date: '2026-12-02' },
    { id: '#1031', sellerId: 1, buyer: 'Sana R.', item: 'Leather Wallet', amount: 699, status: 'delivered', date: '2026-11-30' },
    { id: '#1028', sellerId: 1, buyer: 'Vikram T.', item: 'Cotton Kurta (L, White)', amount: 899, status: 'cancelled', date: '2026-11-29' },
  ],
  coupons: [
    { id: 1, sellerId: 1, code: 'WELCOME10', type: 'percent', value: 10, limit: 100, used: 46, expiry: '2027-01-31' },
    { id: 2, sellerId: 1, code: 'FLAT200', type: 'flat', value: 200, limit: 50, used: 50, expiry: '2026-11-30' },
  ],
  reviews: [
    { id: 1, sellerId: 1, product: 'Wireless Headphones', user: 'Riya S.', rating: 5, text: 'Great sound and battery!', status: 'approved' },
    { id: 2, sellerId: 1, product: 'Running Shoes', user: 'Neha D.', rating: 4, text: 'Comfortable, true to size.', status: 'approved' },
    { id: 3, sellerId: 1, product: 'Cotton Kurta', user: 'Karan P.', rating: 2, text: 'Colour faded after wash.', status: 'pending' },
    { id: 4, sellerId: 2, product: 'Wall Clock', user: 'Meera J.', rating: 5, text: 'Looks premium.', status: 'pending' },
  ],
  payouts: [
    { id: 1, sellerId: 1, period: 'Nov 2026', gross: 48200, paid: true },
    { id: 2, sellerId: 1, period: 'Dec 1-15', gross: 21500, paid: false },
    { id: 3, sellerId: 2, period: 'Nov 2026', gross: 35600, paid: true },
    { id: 4, sellerId: 2, period: 'Dec 1-15', gross: 12900, paid: false },
  ],
  weekly: [
    { day: 'Mon', revenue: 12400, orders: 14 }, { day: 'Tue', revenue: 15800, orders: 18 },
    { day: 'Wed', revenue: 9800, orders: 11 }, { day: 'Thu', revenue: 18200, orders: 21 },
    { day: 'Fri', revenue: 21500, orders: 25 }, { day: 'Sat', revenue: 17300, orders: 19 },
    { day: 'Sun', revenue: 24100, orders: 28 },
  ],
}
