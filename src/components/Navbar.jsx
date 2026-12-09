import { Link, NavLink, useNavigate } from 'react-router-dom';

import {
    Heart,
    ShoppingCart,
    UserRound,
    Search,
    Truck,
    Gift,
    ShoppingBag,
    Menu,
    ChevronDown,
    Package
} from 'lucide-react';

import { useEffect, useState } from 'react';
import './Navbar.css';

function Navbar() {
    const [cartCount, setCartCount] = useState(0);
    const [wishlistCount, setWishlistCount] = useState(0);
    const [currentUser, setCurrentUser] = useState(null);

    const [searchQuery, setSearchQuery] = useState('');
    const [category, setCategory] = useState('All Categories');
    const [showCategories, setShowCategories] = useState(false);

    const navigate = useNavigate();

    const categories = [
        'Electronics',
        'Fashion',
        'Beauty',
        'Home & Kitchen',
        'Footwear',
        'Accessories'
    ];

    // CART COUNT
    useEffect(() => {
        function updateCartCount() {
            const cart = JSON.parse(localStorage.getItem('cart')) || [];

            const total = cart.reduce(
                (sum, item) => sum + (Number(item.quantity) || 0),
                0
            );

            setCartCount(total);
        }

        updateCartCount();

        window.addEventListener('cartUpdated', updateCartCount);

        return () => {
            window.removeEventListener('cartUpdated', updateCartCount);
        };
    }, []);

    // WISHLIST COUNT
    useEffect(() => {
        function updateWishlistCount() {
            const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
            setWishlistCount(wishlist.length);
        }

        updateWishlistCount();

        window.addEventListener('wishlistUpdated', updateWishlistCount);

        return () => {
            window.removeEventListener('wishlistUpdated', updateWishlistCount);
        };
    }, []);

    // USER LOGIN STATUS
    useEffect(() => {
        function updateUser() {
            const user = JSON.parse(localStorage.getItem('currentUser'));
            setCurrentUser(user);
        }

        updateUser();

        window.addEventListener('authUpdated', updateUser);
        window.addEventListener('storage', updateUser);

        return () => {
            window.removeEventListener('authUpdated', updateUser);
            window.removeEventListener('storage', updateUser);
        };
    }, []);

    // SEARCH
    function handleSearch(e) {
        e.preventDefault();

        if (!searchQuery.trim() && category === 'All Categories') {
            return;
        }

        navigate(
            `/search?q=${encodeURIComponent(searchQuery.trim())}&category=${encodeURIComponent(category)}`
        );
    }

    // CATEGORY NAVIGATION
    function handleCategoryClick(selectedCategory) {
        setShowCategories(false);

        navigate(
            `/shop?category=${encodeURIComponent(selectedCategory)}`
        );
    }

    return (
        <header className="navbar-wrapper">

            {/* ANNOUNCEMENT BAR */}
            <div className="announcement-bar">

                <div className="announcement-left">
                    <Truck size={15} className="accent-icon" />
                    <span>
                        Free Shipping on orders over{' '}
                        <strong className="highlight">₹999</strong>
                    </span>
                </div>

                <div className="announcement-center">
                    <Gift size={15} className="accent-icon" />
                    <span>
                        Use Code: <strong className="highlight">WELCOME10</strong> for{' '}
                        <strong className="highlight">10% OFF</strong>
                    </span>
                </div>

                <div className="announcement-right">
                    <Link to="/help">Help</Link>
                    <span>|</span>
                    <Link to="/track-order">Track Order</Link>
                    <span>|</span>
                    <Link to="/faq">FAQ</Link>
                </div>

            </div>

            <nav>

                {/* MAIN HEADER */}
                <div className="main-header">

                    <Link to="/" className="logo">
                        <div className="logo-icon">
                            <ShoppingBag size={24} color="white" />
                        </div>

                        <div className="logo-text">
                            <h2>
                                Shop<span>Ease</span>
                            </h2>
                            <p>Shop More, Pay Less</p>
                        </div>
                    </Link>

                    {/* SEARCH */}
                    <form
                        className="search-container"
                        onSubmit={handleSearch}
                    >
                        <input
                            type="text"
                            placeholder="Search for products, brands and more..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />

                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        >
                            <option>All Categories</option>

                            {categories.map((item) => (
                                <option key={item} value={item}>
                                    {item}
                                </option>
                            ))}
                        </select>

                        <button type="submit" aria-label="Search">
                            <Search size={18} />
                        </button>
                    </form>

                    {/* NAV ACTIONS */}
                    <div className="nav-actions">

                        <Link to={currentUser ? '/accounts' : '/login'}>
                            <UserRound />
                            <span>
                                {currentUser ? 'My Account' : 'Account'}
                            </span>
                        </Link>

                        <Link to="/orders">
                            <Package />
                            <span>My Orders</span>
                        </Link>

                        <Link to="/wishlist" className="wishlist-link">
                            <div className="wishlist-icon-wrapper">
                                <Heart />
                                <span className="wishlist-badge">
                                    {wishlistCount}
                                </span>
                            </div>

                            <span>Wishlist</span>
                        </Link>

                        <Link to="/cart" className="cart-link">
                            <div className="cart-icon-wrapper">
                                <ShoppingCart />
                                <span className="cart-badge">
                                    {cartCount}
                                </span>
                            </div>

                            <span>Cart</span>
                        </Link>

                    </div>

                </div>

                {/* NAVIGATION MENU */}
                <div className="nav-menu">

                    <div className="categories-dropdown-wrapper">

                        <button
                            className="all-categories"
                            onClick={() => setShowCategories(!showCategories)}
                        >
                            <Menu size={18} />
                            <span>ALL CATEGORIES</span>
                            <ChevronDown size={15} />
                        </button>

                        {showCategories && (
                            <div className="categories-dropdown">
                                {categories.map((item) => (
                                    <button
                                        key={item}
                                        onClick={() => handleCategoryClick(item)}
                                    >
                                        {item}
                                    </button>
                                ))}
                            </div>
                        )}

                    </div>

                    <ul>
                        <li><NavLink to="/" end>Home</NavLink></li>
                        <li><NavLink to="/shop">Shop</NavLink></li>
                        <li><Link to="/#categories">Categories</Link></li>
                        <li><Link to="/#deals">Deals</Link></li>
                        <li><Link to="/#new-arrivals">New Arrivals</Link></li>
                        <li><NavLink to="/blog">Blog</NavLink></li>
                        <li><NavLink to="/contact">Contact Us</NavLink></li>
                    </ul>

                </div>

            </nav>

        </header>
    );
}

export default Navbar;
