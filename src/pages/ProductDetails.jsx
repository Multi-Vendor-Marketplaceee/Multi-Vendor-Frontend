import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
    ShoppingCart,
    Star,
    ArrowLeft,
    Check,
    Heart
} from 'lucide-react';

import { products } from '../data/Product';
import './ProductDetails.css';

function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const product = products.find(item => item.id === Number(id));

    const [selectedColor, setSelectedColor] = useState('');
    const [selectedSize, setSelectedSize] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [message, setMessage] = useState('');
    const [selectedImage, setSelectedImage] = useState('');
    const [isWishlisted, setIsWishlisted] = useState(false);

    // Review states
    const [reviews, setReviews] = useState([]);
    const [reviewName, setReviewName] = useState('');
    const [reviewText, setReviewText] = useState('');
    const [reviewRating, setReviewRating] = useState(5);
    const [reviewMessage, setReviewMessage] = useState('');

    const colors = product?.variants?.colors || [];
    const sizes = product?.variants?.sizes || [];

    // Set initial product image and load product reviews
    useEffect(() => {
        if (product) {
            setSelectedImage(product.image);
            setSelectedColor('');
            setSelectedSize('');
            setQuantity(1);
            setMessage('');

            // Load wishlist status
            const savedWishlist = JSON.parse(
                localStorage.getItem('wishlist')
            ) || [];

            setIsWishlisted(
                savedWishlist.some(item => item.id === product.id)
            );

            // Load product reviews
            const savedReviews = JSON.parse(
                localStorage.getItem(`reviews-${product.id}`)
            ) || [];

            setReviews(savedReviews);
            setReviewName('');
            setReviewText('');
            setReviewRating(5);
            setReviewMessage('');
        }
    }, [product]);

    if (!product) {
        return (
            <div className="product-not-found">
                <h2>Product Not Found</h2>

                <button onClick={() => navigate('/shop')}>
                    Back to Shop
                </button>
            </div>
        );
    }

    // Get images for selected colour
    const colorImages = product.variants?.colorImages || {};

    const availableImages = selectedColor && colorImages[selectedColor]
        ? colorImages[selectedColor]
        : [product.image];

    // Handle colour change
    function handleColorChange(color) {
        setSelectedColor(color);
        setSelectedImage(colorImages[color]?.[0] || product.image);
        setMessage('');
    }

    // Add product to cart
    function handleAddToCart() {
        if (colors.length > 0 && !selectedColor) {
            setMessage('Please select a colour.');
            return;
        }

        if (sizes.length > 0 && !selectedSize) {
            setMessage('Please select a size.');
            return;
        }

        if (quantity > product.stock) {
            setMessage('Selected quantity exceeds available stock.');
            return;
        }

        const cart = JSON.parse(localStorage.getItem('cart')) || [];

        const existingProduct = cart.find(item =>
            item.id === product.id &&
            item.selectedColor === selectedColor &&
            item.selectedSize === selectedSize
        );

        const currentQuantity = existingProduct
            ? existingProduct.quantity
            : 0;

        if (currentQuantity + quantity > product.stock) {
            setMessage('Maximum available stock reached.');
            return;
        }

        if (existingProduct) {
            existingProduct.quantity += quantity;
        } else {
            cart.push({
                ...product,
                selectedColor,
                selectedSize,
                quantity
            });
        }

        localStorage.setItem('cart', JSON.stringify(cart));

        window.dispatchEvent(new Event('cartUpdated'));

        setMessage('Product successfully added to cart!');
    }

    // Add or remove this product from wishlist
    function handleWishlistToggle() {
        const savedWishlist = JSON.parse(
            localStorage.getItem('wishlist')
        ) || [];

        const alreadySaved = savedWishlist.some(
            item => item.id === product.id
        );

        const updatedWishlist = alreadySaved
            ? savedWishlist.filter(item => item.id !== product.id)
            : [...savedWishlist, product];

        localStorage.setItem(
            'wishlist',
            JSON.stringify(updatedWishlist)
        );

        setIsWishlisted(!alreadySaved);

        window.dispatchEvent(new Event('wishlistUpdated'));

        setMessage(
            alreadySaved
                ? 'Product removed from wishlist.'
                : 'Product added to wishlist!'
        );
    }

    // Submit a product review
    function handleReviewSubmit(event) {
        event.preventDefault();

        if (!reviewName.trim() || !reviewText.trim()) {
            setReviewMessage('Please enter your name and review.');
            return;
        }

        const newReview = {
            id: Date.now(),
            name: reviewName.trim(),
            rating: reviewRating,
            text: reviewText.trim(),
            date: new Date().toLocaleDateString('en-IN')
        };

        const updatedReviews = [newReview, ...reviews];

        setReviews(updatedReviews);

        localStorage.setItem(
            `reviews-${product.id}`,
            JSON.stringify(updatedReviews)
        );

        setReviewName('');
        setReviewText('');
        setReviewRating(5);

        setReviewMessage('Your review has been submitted!');
    }

    return (
        <section className="product-details-page">

            <button
                className="product-back-btn"
                onClick={() => navigate(-1)}
            >
                <ArrowLeft size={17} />
                Back
            </button>

            <div className="product-details-container">

                {/* Product Images */}
                <div className="product-gallery">

                    <div className="product-details-image">
                        <img
                            src={selectedImage || product.image}
                            alt={`${product.name} ${selectedColor}`}
                        />
                    </div>

                    <div className="product-image-thumbnails">
                        {availableImages.map((image, index) => (
                            <button
                                key={`${image}-${index}`}
                                className={
                                    selectedImage === image
                                        ? 'product-thumbnail active'
                                        : 'product-thumbnail'
                                }
                                onClick={() => setSelectedImage(image)}
                            >
                                <img
                                    src={image}
                                    alt={`${product.name} view ${index + 1}`}
                                />
                            </button>
                        ))}
                    </div>

                </div>

                {/* Product Information */}
                <div className="product-details-info">

                    <span className="product-details-category">
                        {product.category}
                    </span>

                    <h1>{product.name}</h1>

                    <div className="product-details-rating">
                        <Star
                            size={18}
                            fill="#f5a623"
                            color="#f5a623"
                        />

                        <span>{product.rating} / 5</span>
                    </div>

                    <div className="product-details-price">
                        <strong>
                            ₹{product.price.toLocaleString('en-IN')}
                        </strong>

                        <del>
                            ₹{product.oldPrice.toLocaleString('en-IN')}
                        </del>
                    </div>

                    <p className="product-details-description">
                        {product.description}
                    </p>

                    {/* Colour Selection */}
                    {colors.length > 0 && (
                        <div className="product-variant-group">

                            <h3>
                                Colour:
                                <span>
                                    {selectedColor || ' Select a colour'}
                                </span>
                            </h3>

                            <div className="product-color-options">
                                {colors.map(color => (
                                    <button
                                        key={color}
                                        className={
                                            selectedColor === color
                                                ? 'color-option active'
                                                : 'color-option'
                                        }
                                        onClick={() => handleColorChange(color)}
                                    >
                                        {color}

                                        {selectedColor === color && (
                                            <Check size={14} />
                                        )}
                                    </button>
                                ))}
                            </div>

                        </div>
                    )}

                    {/* Size Selection */}
                    {sizes.length > 0 && (
                        <div className="product-variant-group">

                            <h3>
                                Size:
                                <span>
                                    {selectedSize || ' Select a size'}
                                </span>
                            </h3>

                            <div className="product-size-options">
                                {sizes.map(size => (
                                    <button
                                        key={size}
                                        className={
                                            selectedSize === size
                                                ? 'size-option active'
                                                : 'size-option'
                                        }
                                        onClick={() => {
                                            setSelectedSize(size);
                                            setMessage('');
                                        }}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>

                        </div>
                    )}

                    {/* Stock */}
                    <p className={
                        product.stock > 0
                            ? 'product-details-stock'
                            : 'product-details-out-stock'
                    }>
                        {product.stock > 0
                            ? `${product.stock} items available`
                            : 'Currently Out of Stock'}
                    </p>

                    {/* Quantity */}
                    {product.stock > 0 && (
                        <div className="product-quantity">

                            <h3>Quantity:</h3>

                            <div>
                                <button
                                    onClick={() => setQuantity(prev =>
                                        Math.max(1, prev - 1)
                                    )}
                                    disabled={quantity <= 1}
                                >
                                    -
                                </button>

                                <span>{quantity}</span>

                                <button
                                    onClick={() => setQuantity(prev =>
                                        Math.min(product.stock, prev + 1)
                                    )}
                                    disabled={quantity >= product.stock}
                                >
                                    +
                                </button>
                            </div>

                        </div>
                    )}

                    {/* Success or Error Message */}
                    {message && (
                        <p className="product-details-message">
                            {message}
                        </p>
                    )}

                    {/* Cart and Wishlist Buttons */}
                    <div className="product-details-action-buttons">

                        <button
                            className="product-details-cart-btn"
                            onClick={handleAddToCart}
                            disabled={product.stock <= 0}
                        >
                            <ShoppingCart size={19} />

                            {product.stock > 0
                                ? 'Add to Cart'
                                : 'Out of Stock'}
                        </button>

                        <button
                            type="button"
                            className={`product-details-wishlist-btn ${
                                isWishlisted ? 'active' : ''
                            }`}
                            onClick={handleWishlistToggle}
                            aria-label={
                                isWishlisted
                                    ? 'Remove from wishlist'
                                    : 'Add to wishlist'
                            }
                            title={
                                isWishlisted
                                    ? 'Remove from wishlist'
                                    : 'Add to wishlist'
                            }
                        >
                            <Heart
                                size={21}
                                fill={
                                    isWishlisted
                                        ? 'currentColor'
                                        : 'none'
                                }
                            />

                            {isWishlisted ? 'Saved' : 'Wishlist'}
                        </button>

                    </div>

                </div>

            </div>

            {/* PRODUCT REVIEWS */}
            <div className="product-reviews-section">

                <div className="reviews-heading">
                    <h2>Customer Reviews</h2>
                    <span>{reviews.length} Reviews</span>
                </div>

                {/* Review Form */}
                <form
                    className="review-form"
                    onSubmit={handleReviewSubmit}
                >

                    <h3>Write a Review</h3>

                    <label>Your Rating</label>

                    <div className="review-star-selector">
                        {[1, 2, 3, 4, 5].map(star => (
                            <button
                                type="button"
                                key={star}
                                onClick={() => setReviewRating(star)}
                                className={
                                    star <= reviewRating ? 'active' : ''
                                }
                            >
                                <Star
                                    size={25}
                                    fill={
                                        star <= reviewRating
                                            ? '#f5a623'
                                            : 'none'
                                    }
                                    color={
                                        star <= reviewRating
                                            ? '#f5a623'
                                            : '#aaa'
                                    }
                                />
                            </button>
                        ))}
                    </div>

                    <label htmlFor="review-name">Your Name</label>

                    <input
                        id="review-name"
                        type="text"
                        placeholder="Enter your name"
                        value={reviewName}
                        onChange={event =>
                            setReviewName(event.target.value)
                        }
                    />

                    <label htmlFor="review-text">Your Review</label>

                    <textarea
                        id="review-text"
                        placeholder="Share your experience with this product..."
                        value={reviewText}
                        onChange={event =>
                            setReviewText(event.target.value)
                        }
                        rows="4"
                    />

                    {reviewMessage && (
                        <p className="review-message">
                            {reviewMessage}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="submit-review-btn"
                    >
                        Submit Review
                    </button>

                </form>

                {/* Display Reviews */}
                <div className="reviews-list">

                    {reviews.length === 0 ? (

                        <p className="no-reviews">
                            No reviews yet. Be the first to review this product!
                        </p>

                    ) : (

                        reviews.map(review => (
                            <div className="review-card" key={review.id}>

                                <div className="review-card-header">
                                    <h4>{review.name}</h4>
                                    <span>{review.date}</span>
                                </div>

                                <div className="review-card-stars">
                                    {[1, 2, 3, 4, 5].map(star => (
                                        <Star
                                            key={star}
                                            size={16}
                                            fill={
                                                star <= review.rating
                                                    ? '#f5a623'
                                                    : 'none'
                                            }
                                            color={
                                                star <= review.rating
                                                    ? '#f5a623'
                                                    : '#ccc'
                                            }
                                        />
                                    ))}
                                </div>

                                <p>{review.text}</p>

                            </div>
                        ))

                    )}

                </div>

            </div>

        </section>
    );
}

export default ProductDetails;