import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    Heart,
    ShoppingCart,
    Trash2,
    Star,
    CheckCircle
} from 'lucide-react';
import './Wishlist.css';

function Wishlist() {
    const navigate = useNavigate();

    const [wishlist, setWishlist] = useState([]);
    const [message, setMessage] = useState('');

    // Load wishlist from localStorage
    useEffect(() => {
        const savedWishlist = JSON.parse(
            localStorage.getItem('wishlist')
        ) || [];

        setWishlist(savedWishlist);
    }, []);

    // Remove product from wishlist
    function removeProduct(id) {
        const updatedWishlist = wishlist.filter(
            item => item.id !== id
        );

        setWishlist(updatedWishlist);

        localStorage.setItem(
            'wishlist',
            JSON.stringify(updatedWishlist)
        );

        setMessage('Product removed from wishlist.');
    }

    // Move product to cart
    function addToCart(product) {
        if (product.stock <= 0) {
            setMessage('Sorry, this product is out of stock.');
            return;
        }

        const cart = JSON.parse(
            localStorage.getItem('cart')
        ) || [];

        const existingProduct = cart.find(
            item => item.id === product.id
        );

        if (existingProduct) {
            existingProduct.quantity += 1;
        } else {
            cart.push({
                ...product,
                quantity: 1
            });
        }

        localStorage.setItem('cart', JSON.stringify(cart));

        // Remove product from wishlist
        const updatedWishlist = wishlist.filter(
            item => item.id !== product.id
        );

        setWishlist(updatedWishlist);

        localStorage.setItem(
            'wishlist',
            JSON.stringify(updatedWishlist)
        );

        // Update navbar cart count
        window.dispatchEvent(new Event('cartUpdated'));

        setMessage(`${product.name} moved to your cart!`);
    }

    // Open product details
    function openProduct(id) {
        navigate(`/product/${id}`);
    }

    return (
        <section className="wishlist-page">

            {/* Heading */}
            <div className="wishlist-heading">
                <h1>My Wishlist</h1>
                <p>{wishlist.length} saved products</p>
            </div>

            {/* Feedback Message */}
            {message && (
                <div className="wishlist-message">
                    <CheckCircle size={17} />
                    <span>{message}</span>
                </div>
            )}

            {/* Empty Wishlist */}
            {wishlist.length === 0 ? (

                <div className="empty-wishlist">
                    <Heart size={55} />

                    <h2>Your wishlist is empty!</h2>

                    <p>
                        Save your favourite products to find them here.
                    </p>

                    <Link to="/shop">
                        Explore Products
                    </Link>
                </div>

            ) : (

                <div className="wishlist-grid">

                    {wishlist.map(product => (

                        <div className="wishlist-card" key={product.id}>

                            {/* Product Image */}
                            <div
                                className="wishlist-image"
                                onClick={() => openProduct(product.id)}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        openProduct(product.id);
                                    }
                                }}
                            >
                                <img
                                    src={product.image}
                                    alt={product.name}
                                />

                                <button
                                    type="button"
                                    className="wishlist-remove"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        removeProduct(product.id);
                                    }}
                                    aria-label="Remove from wishlist"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>

                            {/* Product Details */}
                            <div className="wishlist-details">

                                <span className="wishlist-category">
                                    {product.category}
                                </span>

                                <h3
                                    onClick={() => openProduct(product.id)}
                                >
                                    {product.name}
                                </h3>

                                {/* Rating */}
                                <div className="wishlist-rating">
                                    <Star
                                        size={15}
                                        fill="#f5a623"
                                        color="#f5a623"
                                    />
                                    <span>{product.rating}</span>
                                </div>

                                {/* Price */}
                                <p className="wishlist-price">
                                    ₹{product.price.toLocaleString('en-IN')}
                                </p>

                                {/* Stock */}
                                <p className={
                                    product.stock > 0
                                        ? 'wishlist-stock'
                                        : 'wishlist-out-stock'
                                }>
                                    {product.stock > 0
                                        ? 'In Stock'
                                        : 'Out of Stock'}
                                </p>

                                {/* Add to Cart */}
                                <button
                                    type="button"
                                    className="wishlist-cart-btn"
                                    onClick={() => addToCart(product)}
                                    disabled={product.stock <= 0}
                                >
                                    <ShoppingCart size={17} />

                                    {product.stock > 0
                                        ? 'Move to Cart'
                                        : 'Out of Stock'}
                                </button>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </section>
    );
}

export default Wishlist;