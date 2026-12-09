import { Star, Heart, ShoppingCart } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { products } from '../data/Product';
import './FeaturedProducts.css';

// Select featured products from the central catalogue
const featuredIds = [101, 104, 103, 102, 106];

export const featuredProducts = products
  .filter(product => featuredIds.includes(product.id))
  .map(product => ({
    ...product,
    discount: Math.round(
      ((product.oldPrice - product.price) / product.oldPrice) * 100
    ) + '% OFF'
  }));

function FeaturedProducts() {
  const navigate = useNavigate();

  const [addedId, setAddedId] = useState(null);
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const savedWishlist =
      JSON.parse(localStorage.getItem('wishlist')) || [];

    setWishlist(savedWishlist);
  }, []);

  // Wishlist functionality
  function toggleWishlist(product) {
    const alreadyAdded = wishlist.some(
      item => item.id === product.id
    );

    let updatedWishlist;

    if (alreadyAdded) {
      updatedWishlist = wishlist.filter(
        item => item.id !== product.id
      );
    } else {
      updatedWishlist = [...wishlist, product];
    }

    setWishlist(updatedWishlist);

    localStorage.setItem(
      'wishlist',
      JSON.stringify(updatedWishlist)
    );
  }

  // Add to Cart functionality
  function addToCart(product) {
    const cart =
      JSON.parse(localStorage.getItem('cart')) || [];

    const existingProduct = cart.find(
      item =>
        item.id === product.id &&
        !item.selectedColor &&
        !item.selectedSize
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

    setAddedId(product.id);

    window.dispatchEvent(new Event('cartUpdated'));

    setTimeout(() => {
      setAddedId(null);
    }, 1500);
  }

  return (
    <section className="featured-section">

      <div className="featured-header">
        <div>
          <p className="section-label">OUR COLLECTION</p>

          <h2>Featured Products</h2>

          <p className="section-description">
            Explore our handpicked products just for you.
          </p>
        </div>

        <button
          className="view-all-btn"
          onClick={() => navigate('/shop')}
        >
          View All →
        </button>
      </div>

      <div className="products-container">

        {featuredProducts.map(product => (

          <div className="product-card" key={product.id}>

            {/* Product Image */}
            <div
              className="product-image"
              onClick={() => navigate(`/product/${product.id}`)}
              style={{ cursor: 'pointer' }}
            >
              <img
                src={product.image}
                alt={product.name}
              />

              <span className="discount-badge">
                {product.discount}
              </span>

              <button
                className="wishlist-btn"
                aria-label={
                  wishlist.some(item => item.id === product.id)
                    ? 'Remove from wishlist'
                    : 'Add to wishlist'
                }
                onClick={e => {
                  e.stopPropagation();
                  toggleWishlist(product);
                }}
              >
                <Heart
                  size={19}
                  fill={
                    wishlist.some(item => item.id === product.id)
                      ? '#b42318'
                      : 'none'
                  }
                  color={
                    wishlist.some(item => item.id === product.id)
                      ? '#b42318'
                      : 'currentColor'
                  }
                />
              </button>
            </div>

            {/* Product Information */}
            <div className="product-details">

              <p className="product-category">
                {product.category}
              </p>

              <h3
                onClick={() => navigate(`/product/${product.id}`)}
                style={{ cursor: 'pointer' }}
              >
                {product.name}
              </h3>

              <div className="product-rating">
                <Star
                  size={15}
                  fill="#f5a623"
                  color="#f5a623"
                />

                <span>{product.rating}</span>
              </div>

              <div className="product-pricing">

                <span className="current-price">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>

                <span className="old-price">
                  ₹{product.oldPrice.toLocaleString('en-IN')}
                </span>

              </div>

              <button
                className="add-cart-btn"
                onClick={() => addToCart(product)}
              >
                <ShoppingCart size={17} />

                {addedId === product.id
                  ? 'Added ✓'
                  : 'Add to Cart'}
              </button>

            </div>
          </div>

        ))}

      </div>
    </section>
  );
}

export default FeaturedProducts;