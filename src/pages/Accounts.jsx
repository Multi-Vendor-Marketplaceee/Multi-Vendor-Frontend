import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    UserRound,
    Package,
    Heart,
    ShoppingBag,
    MapPin,
    Settings,
    LogOut,
    ArrowRight,
    Mail,
    Phone,
    LayoutDashboard
} from 'lucide-react';

import './Accounts.css';

function Accounts() {
    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [orderCount, setOrderCount] = useState(0);
    const [wishlistCount, setWishlistCount] = useState(0);

    useEffect(() => {
        const savedUser = JSON.parse(localStorage.getItem('currentUser'));

        if (!savedUser) {
            navigate('/login');
            return;
        }

        setUser(savedUser);

        const orders = JSON.parse(localStorage.getItem('orders')) || [];
        const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

        setOrderCount(orders.length);
        setWishlistCount(wishlist.length);
    }, [navigate]);

    function handleLogout() {
        localStorage.removeItem('currentUser');
        navigate('/login');
    }

    if (!user) {
        return null;
    }

    return (
        <main className="account-page">

            <div className="account-header">
                <div>
                    <p className="account-breadcrumb">
                        Home / My Account
                    </p>

                    <h1>My Account</h1>
                    <p>Manage your profile and shopping activities.</p>
                </div>

                <button
                    className="account-logout"
                    onClick={handleLogout}
                >
                    <LogOut size={17} />
                    Logout
                </button>
            </div>

            <section className="account-welcome">
                <div className="account-avatar">
                    <UserRound size={35} />
                </div>

                <div>
                    <p>Welcome back,</p>
                    <h2>{user.name}</h2>
                    <span>{user.email}</span>
                </div>
            </section>

            <section className="account-stats">

                <div className="account-stat-card">
                    <div className="account-stat-icon orders-icon">
                        <Package size={23} />
                    </div>

                    <div>
                        <h3>{orderCount}</h3>
                        <p>Total Orders</p>
                    </div>
                </div>

                <div className="account-stat-card">
                    <div className="account-stat-icon wishlist-icon">
                        <Heart size={23} />
                    </div>

                    <div>
                        <h3>{wishlistCount}</h3>
                        <p>Wishlist Items</p>
                    </div>
                </div>

                <div className="account-stat-card">
                    <div className="account-stat-icon shopping-icon">
                        <ShoppingBag size={23} />
                    </div>

                    <div>
                        <h3>Shop</h3>
                        <p>Explore Products</p>
                    </div>
                </div>

            </section>

            <section className="account-content">

                <div className="account-profile-card">
                    <div className="account-section-heading">
                        <h2>Personal Information</h2>
                        <UserRound size={20} />
                    </div>

                    <div className="account-detail">
                        <Mail size={19} />
                        <div>
                            <span>Email Address</span>
                            <p>{user.email}</p>
                        </div>
                    </div>

                    <div className="account-detail">
                        <Phone size={19} />
                        <div>
                            <span>Phone Number</span>
                            <p>{user.phone || 'Not provided'}</p>
                        </div>
                    </div>

                    <div className="account-detail">
                        <UserRound size={19} />
                        <div>
                            <span>Full Name</span>
                            <p>{user.name}</p>
                        </div>
                    </div>
                </div>

                <div className="account-links-card">
                    <div className="account-section-heading">
                        <h2>Quick Links</h2>
                        <LayoutDashboard size={20} />
                    </div>

                    <Link to="/orders" className="account-quick-link">
                        <div>
                            <Package size={19} />
                            <span>My Orders</span>
                        </div>
                        <ArrowRight size={18} />
                    </Link>

                    <Link to="/wishlist" className="account-quick-link">
                        <div>
                            <Heart size={19} />
                            <span>My Wishlist</span>
                        </div>
                        <ArrowRight size={18} />
                    </Link>

                    <Link to="/cart" className="account-quick-link">
                        <div>
                            <ShoppingBag size={19} />
                            <span>My Cart</span>
                        </div>
                        <ArrowRight size={18} />
                    </Link>

                    <Link to="/shop" className="account-quick-link">
                        <div>
                            <Package size={19} />
                            <span>Continue Shopping</span>
                        </div>
                        <ArrowRight size={18} />
                    </Link>

                    <Link to="/contact" className="account-quick-link">
                        <div>
                            <Settings size={19} />
                            <span>Help & Support</span>
                        </div>
                        <ArrowRight size={18} />
                    </Link>
                </div>

            </section>

            <div className="account-bottom-banner">
                <div>
                    <h3>Ready for your next purchase?</h3>
                    <p>Discover new arrivals and exciting deals on ShopEase.</p>
                </div>

                <Link to="/shop">
                    Explore Shop
                    <ArrowRight size={17} />
                </Link>
            </div>

        </main>
    );
}

export default Accounts;
