import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Trash2,
    Plus,
    Minus,
    ShoppingBag
} from 'lucide-react';

import './Cart.css';

function Cart() {
    const [cart, setCart] = useState([]);

    // Load cart data
    useEffect(() => {
        const savedCart = JSON.parse(
            localStorage.getItem('cart')
        ) || [];

        setCart(savedCart);
    }, []);

    // Save updated cart
    function updateCart(updatedCart) {
        setCart(updatedCart);

        localStorage.setItem(
            'cart',
            JSON.stringify(updatedCart)
        );

        window.dispatchEvent(new Event('cartUpdated'));
    }

    // Increase quantity
    function increaseQuantity(id, selectedColor, selectedSize) {
        const updatedCart = cart.map(item => {
            const isMatchingItem =
                item.id === id &&
                item.selectedColor === selectedColor &&
                item.selectedSize === selectedSize;

            if (!isMatchingItem) return item;

            const stock = Number(item.stock) || 0;

            if (item.quantity >= stock) {
                return item;
            }

            return {
                ...item,
                quantity: item.quantity + 1
            };
        });

        updateCart(updatedCart);
    }

    // Decrease quantity
    function decreaseQuantity(id, selectedColor, selectedSize) {
        const updatedCart = cart
            .map(item => {
                const isMatchingItem =
                    item.id === id &&
                    item.selectedColor === selectedColor &&
                    item.selectedSize === selectedSize;

                if (!isMatchingItem) return item;

                return {
                    ...item,
                    quantity: item.quantity - 1
                };
            })
            .filter(item => item.quantity > 0);

        updateCart(updatedCart);
    }

    // Remove product
    function removeProduct(id, selectedColor, selectedSize) {
        const updatedCart = cart.filter(item => {
            return !(
                item.id === id &&
                item.selectedColor === selectedColor &&
                item.selectedSize === selectedSize
            );
        });

        updateCart(updatedCart);
    }

    // Calculate subtotal
    const subtotal = cart.reduce(
        (total, item) =>
            total + item.price * item.quantity,
        0
    );

    // Calculate total quantity
    const totalItems = cart.reduce(
        (total, item) =>
            total + item.quantity,
        0
    );

    return (
        <section className="cart-page">

            {/* Heading */}
            <div className="cart-heading">
                <h1>Shopping Cart</h1>
                <p>{totalItems} items in your cart</p>
            </div>

            {cart.length === 0 ? (

                /* Empty Cart */
                <div className="empty-cart">

                    <ShoppingBag size={55} />

                    <h2>Your cart is empty!</h2>

                    <p>
                        Looks like you haven't added anything yet.
                    </p>

                    <Link to="/shop">
                        Continue Shopping
                    </Link>

                </div>

            ) : (

                <div className="cart-container">

                    {/* Cart Products */}
                    <div className="cart-products">

                        {cart.map(item => {

                            const stock = Number(item.stock) || 0;

                            const isMaxStock =
                                item.quantity >= stock;

                            return (

                                <div
                                    className="cart-item"
                                    key={`${item.id}-${item.selectedColor || ''}-${item.selectedSize || ''}`}
                                >

                                    {/* Product Image */}
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                    />

                                    {/* Product Details */}
                                    <div className="cart-item-details">

                                        <h3>{item.name}</h3>

                                        <p>
                                            ₹{item.price.toLocaleString('en-IN')}
                                        </p>

                                        {item.selectedColor && (
                                            <span className="cart-variant">
                                                Colour: {item.selectedColor}
                                            </span>
                                        )}

                                        {item.selectedSize && (
                                            <span className="cart-variant">
                                                Size: {item.selectedSize}
                                            </span>
                                        )}

                                        {/* Quantity Controls */}
                                        <div className="quantity-controls">

                                            <button
                                                onClick={() =>
                                                    decreaseQuantity(
                                                        item.id,
                                                        item.selectedColor,
                                                        item.selectedSize
                                                    )
                                                }
                                                aria-label="Decrease quantity"
                                            >
                                                <Minus size={15} />
                                            </button>

                                            <span>{item.quantity}</span>

                                            <button
                                                onClick={() =>
                                                    increaseQuantity(
                                                        item.id,
                                                        item.selectedColor,
                                                        item.selectedSize
                                                    )
                                                }
                                                disabled={isMaxStock}
                                                aria-label="Increase quantity"
                                                title={
                                                    isMaxStock
                                                        ? 'Maximum available stock reached'
                                                        : 'Increase quantity'
                                                }
                                            >
                                                <Plus size={15} />
                                            </button>

                                        </div>

                                        {isMaxStock && stock > 0 && (
                                            <small className="stock-limit-message">
                                                Maximum available stock reached
                                            </small>
                                        )}

                                        {stock <= 0 && (
                                            <small className="stock-limit-message">
                                                Currently out of stock
                                            </small>
                                        )}

                                    </div>

                                    {/* Price and Remove */}
                                    <div className="cart-item-right">

                                        <strong>
                                            ₹{(
                                                item.price * item.quantity
                                            ).toLocaleString('en-IN')}
                                        </strong>

                                        <button
                                            className="remove-btn"
                                            onClick={() =>
                                                removeProduct(
                                                    item.id,
                                                    item.selectedColor,
                                                    item.selectedSize
                                                )
                                            }
                                            aria-label="Remove product"
                                        >
                                            <Trash2 size={18} />
                                            <span>Remove</span>
                                        </button>

                                    </div>

                                </div>

                            );
                        })}

                    </div>

                    {/* Order Summary */}
                    <div className="cart-summary">

                        <h2>Order Summary</h2>

                        <div className="summary-row">
                            <span>Items ({totalItems})</span>

                            <span>
                                ₹{subtotal.toLocaleString('en-IN')}
                            </span>
                        </div>

                        <div className="summary-row">
                            <span>Shipping</span>
                            <span className="free-shipping">Free</span>
                        </div>

                        <hr />

                        <div className="summary-row total">
                            <strong>Total</strong>

                            <strong>
                                ₹{subtotal.toLocaleString('en-IN')}
                            </strong>
                        </div>

                        <Link
                            to="/checkout"
                            className="checkout-btn"
                        >
                            Proceed to Checkout
                        </Link>

                        <Link
                            to="/shop"
                            className="continue-shopping"
                        >
                            Continue Shopping
                        </Link>

                    </div>

                </div>

            )}

        </section>
    );
}

export default Cart;