import { Star, Heart, ShoppingCart } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { products } from '../data/Product';
import './NewArrivals.css';

// Products not already displayed in Featured Products
const newArrivalIds = [105, 107, 108];

export const newProducts = products.filter(product =>
  newArrivalIds.includes(product.id)
);

function NewArrivals() {
  const navigate = useNavigate();

  const [wishlist, setWishlist] = useState([]);
  const [addedId, setAddedId] = useState(null);

  // Load wishlist from localStorage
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
    <section
      className="new-arrivals-section"
      id="new-arrivals"
    >

      <div className="new-arrivals-header">
        <div>
          <p className="section-label">JUST LANDED</p>

          <h2>New Arrivals</h2>

          <p className="new-arrivals-description">
            Discover the latest additions to our collection.
          </p>
        </div>

        <button
          className="new-view-all-btn"
          onClick={() => navigate('/shop')}
        >
          View All →
        </button>
      </div>

      <div className="new-products-container">

        {newProducts.map(product => (

          <div
            className="new-product-card"
            key={product.id}
          >

            {/* Product Image */}
            <div
              className="new-product-image"
              onClick={() => navigate(`/product/${product.id}`)}
              style={{ cursor: 'pointer' }}
            >
              <img
                src={product.image}
                alt={product.name}
              />

              <span className="new-badge">
                NEW
              </span>

              <button
                className="new-wishlist-btn"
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
            <div className="new-product-details">

              <p className="new-product-category">
                {product.category}
              </p>

              <h3
                onClick={() => navigate(`/product/${product.id}`)}
                style={{ cursor: 'pointer' }}
              >
                {product.name}
              </h3>

              <div className="new-product-rating">
                <Star
                  size={15}
                  fill="#f5a623"
                  color="#f5a623"
                />

                <span>{product.rating}</span>
              </div>

              <div className="new-product-pricing">
                ₹{product.price.toLocaleString('en-IN')}
              </div>

              <button
                className="new-add-cart-btn"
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

export default NewArrivals;