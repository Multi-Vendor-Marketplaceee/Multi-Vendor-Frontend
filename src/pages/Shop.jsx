import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { ShoppingCart, Star, Search, X, Heart } from 'lucide-react';
import { products } from '../data/Product';
import './Shop.css';

function Shop() {
    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();

    const [selectedCategory, setSelectedCategory] = useState(
        searchParams.get('category') || 'All Categories'
    );

    const [searchTerm, setSearchTerm] = useState('');
    const [sortOption, setSortOption] = useState('default');
    const [maxPrice, setMaxPrice] = useState(15000);
    const [minRating, setMinRating] = useState(0);
    const [wishlist, setWishlist] = useState([]);

    // Load saved wishlist and keep it in sync with other pages
    useEffect(() => {
        function loadWishlist() {
            const savedWishlist = JSON.parse(
                localStorage.getItem('wishlist')
            ) || [];

            setWishlist(savedWishlist);
        }

        loadWishlist();

        window.addEventListener('wishlistUpdated', loadWishlist);

        return () => {
            window.removeEventListener('wishlistUpdated', loadWishlist);
        };
    }, []);

    // Add or remove a product from wishlist
    function toggleWishlist(product) {
        const isSaved = wishlist.some(
            item => item.id === product.id
        );

        const updatedWishlist = isSaved
            ? wishlist.filter(item => item.id !== product.id)
            : [...wishlist, product];

        setWishlist(updatedWishlist);

        localStorage.setItem(
            'wishlist',
            JSON.stringify(updatedWishlist)
        );

        window.dispatchEvent(new Event('wishlistUpdated'));
    }

    // Check if product is already saved
    function isInWishlist(productId) {
        return wishlist.some(item => item.id === productId);
    }

    // Sync category with URL
    useEffect(() => {
        setSelectedCategory(
            searchParams.get('category') || 'All Categories'
        );
    }, [searchParams]);

    // Handle Category Change
    function handleCategoryChange(e) {
        const value = e.target.value;

        setSelectedCategory(value);

        if (value === 'All Categories') {
            setSearchParams({});
        } else {
            setSearchParams({ category: value });
        }
    }

    // Open Product Details
    function handleProductClick(productId) {
        navigate(`/product/${productId}`);
    }

    // Filter Products
    let filteredProducts = products.filter(product => {
        const searchMatch =
            product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.description.toLowerCase().includes(searchTerm.toLowerCase());

        const categoryMatch =
            selectedCategory === 'All Categories' ||
            product.category === selectedCategory;

        const priceMatch = product.price <= maxPrice;
        const ratingMatch = product.rating >= minRating;

        return searchMatch && categoryMatch && priceMatch && ratingMatch;
    });

    // Sort Products
    if (sortOption === 'low-high') {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortOption === 'high-low') {
        filteredProducts.sort((a, b) => b.price - a.price);
    } else if (sortOption === 'rating') {
        filteredProducts.sort((a, b) => b.rating - a.rating);
    }

    // Clear Filters
    function handleClearFilters() {
        setSearchTerm('');
        setSelectedCategory('All Categories');
        setMaxPrice(15000);
        setMinRating(0);
        setSortOption('default');
        setSearchParams({});
    }

    return (
        <section className="shop-page">

            {/* Page Heading */}
            <div className="shop-header">
                <h2>Explore Our Products</h2>
                <p>Discover products you'll love.</p>
            </div>

            {/* Product Search */}
            <div className="shop-search">
                <Search size={20} />

                <input
                    type="text"
                    placeholder="Search products, categories..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />

                {searchTerm && (
                    <button
                        type="button"
                        onClick={() => setSearchTerm('')}
                        aria-label="Clear search"
                    >
                        <X size={18} />
                    </button>
                )}
            </div>

            {/* Filters */}
            <div className="shop-filters">

                {/* Category Filter */}
                <div className="filter-group">
                    <label>Category</label>

                    <select
                        value={selectedCategory}
                        onChange={handleCategoryChange}
                    >
                        <option>All Categories</option>
                        <option>Electronics</option>
                        <option>Fashion</option>
                        <option>Beauty</option>
                        <option>Home & Kitchen</option>
                        <option>Footwear</option>
                        <option>Accessories</option>
                    </select>
                </div>

                {/* Price Filter */}
                <div className="filter-group price-filter">
                    <label>
                        Maximum Price: ₹{maxPrice.toLocaleString('en-IN')}
                    </label>

                    <input
                        type="range"
                        min="500"
                        max="15000"
                        step="500"
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(Number(e.target.value))}
                    />
                </div>

                {/* Rating Filter */}
                <div className="filter-group">
                    <label>Minimum Rating</label>

                    <select
                        value={minRating}
                        onChange={(e) => setMinRating(Number(e.target.value))}
                    >
                        <option value="0">All Ratings</option>
                        <option value="3">3+ Stars</option>
                        <option value="4">4+ Stars</option>
                        <option value="4.5">4.5+ Stars</option>
                    </select>
                </div>

                {/* Sorting */}
                <div className="filter-group">
                    <label>Sort By</label>

                    <select
                        value={sortOption}
                        onChange={(e) => setSortOption(e.target.value)}
                    >
                        <option value="default">Default</option>
                        <option value="low-high">Price: Low to High</option>
                        <option value="high-low">Price: High to Low</option>
                        <option value="rating">Top Rated</option>
                    </select>
                </div>

                {/* Clear Filters */}
                <button
                    className="clear-filters-btn"
                    onClick={handleClearFilters}
                >
                    Clear Filters
                </button>

            </div>

            {/* Product Count */}
            <div className="shop-product-count">
                <p>{filteredProducts.length} products found</p>
            </div>

            {/* Product Grid */}
            {filteredProducts.length > 0 ? (

                <div className="shop-products-grid">

                    {filteredProducts.map(product => (

                        <div className="shop-product-card" key={product.id}>

                            {/* Product Image */}
                            <div
                                className="shop-product-image"
                                onClick={() => handleProductClick(product.id)}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        handleProductClick(product.id);
                                    }
                                }}
                            >
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    loading="lazy"
                                />

                                {/* Wishlist Heart */}
                                <button
                                    type="button"
                                    className={`shop-wishlist-btn ${
                                        isInWishlist(product.id) ? 'active' : ''
                                    }`}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        toggleWishlist(product);
                                    }}
                                    aria-label={
                                        isInWishlist(product.id)
                                            ? 'Remove from wishlist'
                                            : 'Add to wishlist'
                                    }
                                    title={
                                        isInWishlist(product.id)
                                            ? 'Remove from wishlist'
                                            : 'Add to wishlist'
                                    }
                                >
                                    <Heart
                                        size={20}
                                        fill={
                                            isInWishlist(product.id)
                                                ? 'currentColor'
                                                : 'none'
                                        }
                                    />
                                </button>

                            </div>

                            {/* Product Information */}
                            <div className="shop-product-info">

                                <span className="shop-product-category">
                                    {product.category}
                                </span>

                                <h3
                                    className="shop-product-name"
                                    onClick={() => handleProductClick(product.id)}
                                >
                                    {product.name}
                                </h3>

                                <p className="shop-product-description">
                                    {product.description}
                                </p>

                                {/* Rating */}
                                <div className="shop-product-rating">
                                    <Star
                                        size={15}
                                        fill="#f5a623"
                                        color="#f5a623"
                                    />

                                    <span>{product.rating}</span>
                                </div>

                                {/* Price */}
                                <div className="shop-product-price">
                                    <strong>
                                        ₹{product.price.toLocaleString('en-IN')}
                                    </strong>

                                    <del>
                                        ₹{product.oldPrice.toLocaleString('en-IN')}
                                    </del>
                                </div>

                                {/* Stock Availability */}
                                <p className={
                                    product.stock > 0
                                        ? 'shop-stock-available'
                                        : 'shop-stock-unavailable'
                                }>
                                    {product.stock > 0
                                        ? `${product.stock} items in stock`
                                        : 'Out of Stock'}
                                </p>

                                {/* View Product */}
                                <button
                                    className="shop-add-cart"
                                    onClick={() => handleProductClick(product.id)}
                                >
                                    <ShoppingCart size={17} />
                                    View Product
                                </button>

                            </div>

                        </div>

                    ))}

                </div>

            ) : (

                <div className="shop-no-products">
                    <h3>No Products Found</h3>
                    <p>Try another search or change your filters.</p>

                    <button onClick={handleClearFilters}>
                        Clear Filters
                    </button>
                </div>

            )}

        </section>
    );
}

export default Shop;