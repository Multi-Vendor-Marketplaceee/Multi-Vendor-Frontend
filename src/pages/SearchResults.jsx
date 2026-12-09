import { useSearchParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Star, ShoppingCart } from 'lucide-react';
import { products } from '../data/Product';
import './SearchResults.css';

function SearchResults() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const query = searchParams.get('q') || '';
    const selectedCategory = searchParams.get('category') || 'All Categories';

    const [filteredProducts, setFilteredProducts] = useState([]);

    useEffect(() => {
        let results = [...products];

        // Search by product name
        if (query.trim()) {
            results = results.filter(product =>
                product.name.toLowerCase().includes(query.toLowerCase())
            );
        }

        // Filter by category
        if (selectedCategory !== 'All Categories') {
            results = results.filter(product =>
                product.category === selectedCategory
            );
        }

        setFilteredProducts(results);
    }, [query, selectedCategory]);

    function handleAddToCart(product) {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];

        const existingProduct = cart.find(item => item.id === product.id);

        if (existingProduct) {
            existingProduct.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }

        localStorage.setItem('cart', JSON.stringify(cart));
        window.dispatchEvent(new Event('cartUpdated'));
        alert(`${product.name} added to cart!`);
    }

    return (
        <section className="search-results-page">

            <div className="search-results-header">
                <h2>Search Results</h2>

                <p>
                    {query
                        ? `Showing results for "${query}"`
                        : `Browsing ${selectedCategory}`}
                </p>

                <span>{filteredProducts.length} products found</span>
            </div>

            {filteredProducts.length > 0 ? (

                <div className="search-products-grid">

                    {filteredProducts.map(product => (

                        <div className="search-product-card" key={product.id}>

                            <div className="search-product-image">
                                <img src={product.image} alt={product.name} />
                            </div>

                            <div className="search-product-info">

                                <span className="search-product-category">
                                    {product.category}
                                </span>

                                <h3>{product.name}</h3>

                                <div className="search-product-rating">
                                    <Star size={15} fill="#f5a623" color="#f5a623" />
                                    <span>{product.rating}</span>
                                </div>

                                <div className="search-product-price">
                                    <strong>₹{product.price}</strong>
                                    <del>₹{product.oldPrice}</del>
                                </div>

                                <button
                                    onClick={() => handleAddToCart(product)}
                                    className="search-add-cart"
                                >
                                    <ShoppingCart size={17} />
                                    Add to Cart
                                </button>

                            </div>
                        </div>

                    ))}

                </div>

            ) : (

                <div className="no-search-results">
                    <h3>No products found!</h3>
                    <p>Try searching with another product name or category.</p>

                    <button onClick={() => navigate('/')}>
                        Back to Home
                    </button>
                </div>

            )}

        </section>
    );
}

export default SearchResults;