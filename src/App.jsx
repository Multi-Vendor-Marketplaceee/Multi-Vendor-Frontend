import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryShowcase from './components/Categoryshowcase';
import FeaturedProducts from './components/FeaturedProducts';
import PromoBanner from './components/Promobanner';
import NewArrivals from './components/NewArrivals';
import Benefits from './components/Benefits';
import CustomerReviews from './components/Customerreview';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';

import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Wishlist from './pages/Wishlist';
import Help from './pages/Help';
import FAQ from './pages/FAQ';
import SearchResults from './pages/SearchResults';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/register';
import Orders from './pages/Orders';
import TrackOrder from './pages/TrackOrder';
import Accounts from './pages/Accounts';

// Seller & Admin portal (Swatismita)
import { PortalProvider } from './portal/PortalContext';
import PortalApp from './portal/PortalApp';

function Home() {
    return (
        <>
            <Hero />
            <CategoryShowcase />
            <FeaturedProducts />
            <PromoBanner />
            <NewArrivals />
            <Benefits />
            <CustomerReviews />
            <Newsletter />
        </>
    );
}

function Shell() {
    // The portal has its own layout, so hide the buyer Navbar/Footer/Chatbot there
    const isPortal = useLocation().pathname.startsWith('/portal');
    return (
        <>
            {!isPortal && <Navbar />}

            <Routes>
                <Route path="/" element={<Home />} />

                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/wishlist" element={<Wishlist />} />

                <Route path="/help" element={<Help />} />
                <Route path="/faq" element={<FAQ />} />

                <Route path="/search" element={<SearchResults />} />
                <Route path="/shop" element={<Shop />} />

                <Route path="/product/:id" element={<ProductDetails />} />

                <Route path="/blog" element={<Blog />} />
                <Route path="/contact" element={<Contact />} />

                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                <Route path="/orders" element={<Orders />} />
                <Route path="/track-order" element={<TrackOrder />} />
                <Route path="/accounts" element={<Accounts />} />
            
                <Route path="/portal/*" element={<PortalApp />} />
            </Routes>

            {!isPortal && <Footer />}
            {!isPortal && <Chatbot />}
        </>
    );
}

function App() {
    return (
        <PortalProvider>
            <BrowserRouter>
                <Shell />
            </BrowserRouter>
        </PortalProvider>
    );
}

export default App;
