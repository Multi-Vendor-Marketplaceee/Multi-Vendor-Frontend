import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    ShoppingBag,
    CreditCard,
    Banknote,
    Tag,
    X,
    ChevronDown,
    ChevronUp,
    CheckCircle
} from 'lucide-react';
import './Checkout.css';

const availableCoupons = [
    {
        code: 'WELCOME10',
        title: 'Welcome Offer',
        description: 'Get 10% OFF on your order.',
        condition: 'No minimum order required.'
    },
    {
        code: 'SAVE200',
        title: 'Special Discount',
        description: 'Get flat ₹200 OFF.',
        condition: 'Minimum order value ₹1,500.'
    }
];

function Checkout() {
    const navigate = useNavigate();

    const cart = JSON.parse(localStorage.getItem('cart')) || [];

    const subtotal = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        pincode: ''
    });

    // Restore payment method after refresh
    const [paymentMethod, setPaymentMethod] = useState(
        () => localStorage.getItem('paymentMethod') || 'COD'
    );

    const [message, setMessage] = useState('');

    // Restore applied coupon after refresh
    const [appliedCoupon, setAppliedCoupon] = useState(() => {
        const savedCoupon = localStorage.getItem('appliedCoupon');

        if (savedCoupon === 'SAVE200' && subtotal < 1500) {
            localStorage.removeItem('appliedCoupon');
            return '';
        }

        return savedCoupon || '';
    });

    const [couponInput, setCouponInput] = useState(
        () => localStorage.getItem('couponInput') || ''
    );

    const [couponMessage, setCouponMessage] = useState(
        () => localStorage.getItem('appliedCoupon')
            ? `${localStorage.getItem('appliedCoupon')} applied!`
            : ''
    );

    const [showCoupons, setShowCoupons] = useState(false);

    // Calculate discount
    let discount = 0;

    if (appliedCoupon === 'WELCOME10') {
        discount = subtotal * 0.10;
    } else if (appliedCoupon === 'SAVE200') {
        discount = 200;
    }

    const finalTotal = Math.max(0, subtotal - discount);

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }

    // Apply coupon
    function handleApplyCoupon(code = couponInput) {
        const coupon = code.trim().toUpperCase();

        if (!coupon) {
            setCouponMessage('Please enter a coupon code.');
            return;
        }

        if (appliedCoupon) {
            setCouponMessage(
                'Remove the current coupon before applying another.'
            );
            return;
        }

        if (coupon === 'WELCOME10') {
            setAppliedCoupon(coupon);
            setCouponInput(coupon);

            localStorage.setItem('appliedCoupon', coupon);
            localStorage.setItem('couponInput', coupon);

            setCouponMessage('WELCOME10 applied! You saved 10%.');

        } else if (coupon === 'SAVE200') {
            if (subtotal < 1500) {
                setCouponMessage(
                    'SAVE200 requires a minimum order of ₹1,500.'
                );
                return;
            }

            setAppliedCoupon(coupon);
            setCouponInput(coupon);

            localStorage.setItem('appliedCoupon', coupon);
            localStorage.setItem('couponInput', coupon);

            setCouponMessage('SAVE200 applied! You saved ₹200.');

        } else {
            setCouponMessage('Invalid coupon code. Please try again.');
        }
    }

    // Remove coupon
    function handleRemoveCoupon() {
        setAppliedCoupon('');
        setCouponInput('');

        localStorage.removeItem('appliedCoupon');
        localStorage.removeItem('couponInput');

        setCouponMessage('Coupon removed.');
    }

    // Save selected payment method
    function handlePaymentChange(method) {
        setPaymentMethod(method);
        localStorage.setItem('paymentMethod', method);
        setMessage('');
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (cart.length === 0) {
            setMessage('Your cart is empty!');
            return;
        }

        // Razorpay integration will be connected with backend later
        if (paymentMethod === 'Razorpay') {
            setMessage(
                'Razorpay integration is coming soon. Please select Cash on Delivery for now.'
            );
            return;
        }

        localStorage.setItem(
            'checkoutDetails',
            JSON.stringify(formData)
        );

        // Create COD order
        const newOrder = {
            id: `SE${Date.now()}`,
            date: new Date().toLocaleDateString('en-IN'),
            status: 'Placed',
            subtotal,
            discount,
            couponCode: appliedCoupon || null,
            total: finalTotal,
            items: cart,
            customer: formData,
            paymentMethod: 'Cash on Delivery',
            paymentStatus: 'Pending'
        };

        const existingOrders = JSON.parse(
            localStorage.getItem('orders')
        ) || [];

        localStorage.setItem(
            'orders',
            JSON.stringify([newOrder, ...existingOrders])
        );

        localStorage.removeItem('cart');
        localStorage.removeItem('appliedCoupon');
        localStorage.removeItem('couponInput');
        localStorage.removeItem('paymentMethod');

        window.dispatchEvent(new Event('cartUpdated'));

        navigate('/orders');
    }

    if (cart.length === 0) {
        return (
            <div className="checkout-empty">
                <ShoppingBag size={50} />
                <h2>Your cart is empty!</h2>
                <button onClick={() => navigate('/')}>
                    Continue Shopping
                </button>
            </div>
        );
    }

    return (
        <section className="checkout-page">

            <div className="checkout-heading">
                <h1>Checkout</h1>
                <p>Complete your details to place your order.</p>
            </div>

            <div className="checkout-container">

                {/* Delivery Information */}
                <form className="checkout-form" onSubmit={handleSubmit}>

                    <h2>Delivery Information</h2>

                    <div className="form-group">
                        <label>Full Name</label>
                        <input
                            type="text"
                            name="fullName"
                            placeholder="Enter your full name"
                            value={formData.fullName}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-row">

                        <div className="form-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Phone Number</label>
                            <input
                                type="tel"
                                name="phone"
                                placeholder="10-digit mobile number"
                                pattern="[0-9]{10}"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                            />
                        </div>

                    </div>

                    <div className="form-group">
                        <label>Full Address</label>
                        <textarea
                            name="address"
                            placeholder="House number, street, landmark..."
                            value={formData.address}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-row">

                        <div className="form-group">
                            <label>City</label>
                            <input
                                type="text"
                                name="city"
                                placeholder="City"
                                value={formData.city}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>State</label>
                            <input
                                type="text"
                                name="state"
                                placeholder="State"
                                value={formData.state}
                                onChange={handleChange}
                                required
                            />
                        </div>

                    </div>

                    <div className="form-group">
                        <label>PIN Code</label>
                        <input
                            type="text"
                            name="pincode"
                            placeholder="6-digit PIN code"
                            pattern="[0-9]{6}"
                            value={formData.pincode}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Payment Method */}
                    <div className="payment-method-section">

                        <h2>Payment Method</h2>

                        <label
                            className={`payment-option ${paymentMethod === 'Razorpay' ? 'selected' : ''}`}
                        >
                            <input
                                type="radio"
                                name="paymentMethod"
                                value="Razorpay"
                                checked={paymentMethod === 'Razorpay'}
                                onChange={() => handlePaymentChange('Razorpay')}
                            />

                            <CreditCard size={22} />

                            <div>
                                <strong>Online Payment</strong>
                                <p>Pay securely using Razorpay</p>
                            </div>
                        </label>

                        <label
                            className={`payment-option ${paymentMethod === 'COD' ? 'selected' : ''}`}
                        >
                            <input
                                type="radio"
                                name="paymentMethod"
                                value="COD"
                                checked={paymentMethod === 'COD'}
                                onChange={() => handlePaymentChange('COD')}
                            />

                            <Banknote size={22} />

                            <div>
                                <strong>Cash on Delivery</strong>
                                <p>Pay when your order arrives</p>
                            </div>
                        </label>

                    </div>

                    {message && (
                        <p className="checkout-message">
                            {message}
                        </p>
                    )}

                    <button type="submit" className="place-order-btn">
                        {paymentMethod === 'COD'
                            ? 'Place Order'
                            : 'Continue to Payment'}
                    </button>

                </form>

                {/* Order Summary */}
                <div className="checkout-summary">

                    <h2>Your Order</h2>

                    <div className="checkout-items">

                        {cart.map((item, index) => (
                            <div
                                className="checkout-item"
                                key={`${item.id}-${index}`}
                            >
                                <img src={item.image} alt={item.name} />

                                <div className="checkout-item-info">
                                    <h4>{item.name}</h4>
                                    <p>Quantity: {item.quantity}</p>
                                </div>

                                <strong>
                                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                                </strong>
                            </div>
                        ))}

                    </div>

                    {/* Available Coupons */}
                    <div className="checkout-coupon">

                        <h3>
                            <Tag size={18} />
                            Coupons & Offers
                        </h3>

                        {!appliedCoupon ? (
                            <>
                                <div className="coupon-input-group">
                                    <input
                                        type="text"
                                        placeholder="Enter coupon code"
                                        value={couponInput}
                                        onChange={(e) => {
                                            setCouponInput(e.target.value);
                                            localStorage.setItem(
                                                'couponInput',
                                                e.target.value
                                            );
                                        }}
                                    />

                                    <button
                                        type="button"
                                        onClick={() => handleApplyCoupon()}
                                    >
                                        Apply
                                    </button>
                                </div>

                                <button
                                    type="button"
                                    className="view-coupons-btn"
                                    onClick={() => setShowCoupons(!showCoupons)}
                                >
                                    {showCoupons
                                        ? 'Hide Available Coupons'
                                        : 'View Available Coupons'}

                                    {showCoupons
                                        ? <ChevronUp size={17} />
                                        : <ChevronDown size={17} />}
                                </button>

                                {showCoupons && (
                                    <div className="available-coupons">

                                        {availableCoupons.map(coupon => {
                                            const isEligible =
                                                coupon.code !== 'SAVE200' ||
                                                subtotal >= 1500;

                                            return (
                                                <div
                                                    className="available-coupon-card"
                                                    key={coupon.code}
                                                >
                                                    <div className="coupon-card-top">
                                                        <div>
                                                            <h4>{coupon.title}</h4>
                                                            <strong>{coupon.code}</strong>
                                                        </div>

                                                        <Tag size={22} />
                                                    </div>

                                                    <p>{coupon.description}</p>
                                                    <small>{coupon.condition}</small>

                                                    <button
                                                        type="button"
                                                        disabled={!isEligible}
                                                        onClick={() => handleApplyCoupon(coupon.code)}
                                                    >
                                                        {isEligible
                                                            ? 'Apply Coupon'
                                                            : 'Minimum Order Not Met'}
                                                    </button>
                                                </div>
                                            );
                                        })}

                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="applied-coupon">
                                <span>
                                    <CheckCircle size={17} />
                                    {appliedCoupon} applied
                                </span>

                                <button
                                    type="button"
                                    onClick={handleRemoveCoupon}
                                >
                                    <X size={16} />
                                    Remove
                                </button>
                            </div>
                        )}

                        {couponMessage && (
                            <p className={
                                appliedCoupon
                                    ? 'coupon-success'
                                    : 'coupon-message'
                            }>
                                {couponMessage}
                            </p>
                        )}

                    </div>

                    {/* Price Summary */}
                    <div className="checkout-total-row">
                        <span>Subtotal</span>
                        <span>₹{subtotal.toLocaleString('en-IN')}</span>
                    </div>

                    {discount > 0 && (
                        <div className="checkout-total-row discount-row">
                            <span>Discount ({appliedCoupon})</span>
                            <span>
                                - ₹{discount.toLocaleString('en-IN')}
                            </span>
                        </div>
                    )}

                    <div className="checkout-total-row">
                        <span>Shipping</span>
                        <span>Free</span>
                    </div>

                    <hr />

                    <div className="checkout-grand-total">
                        <strong>Total</strong>
                        <strong>₹{finalTotal.toLocaleString('en-IN')}</strong>
                    </div>

                    <p className="checkout-note">
                        {paymentMethod === 'COD'
                            ? 'Pay in cash when your order is delivered.'
                            : 'Online payment will be available once Razorpay is connected.'}
                    </p>

                </div>

            </div>

        </section>
    );
}

export default Checkout;
