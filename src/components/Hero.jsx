import { useNavigate } from 'react-router-dom';
import heroImage from '../assets/hero-image.png';
import './Hero.css';

function Hero() {
    const navigate = useNavigate();

    return (
        <section className="hero-section">

            {/* Left Side - Text Content */}
            <div className="hero-content">

                <p className="hero-label">
                    DISCOVER SOMETHING NEW
                </p>

                <h1>
                    Everything You Love,
                    <br />
                    All in One Place
                </h1>

                <p className="hero-description">
                    Explore fashion, beauty, electronics, home essentials
                    and more from multiple sellers.
                </p>

                <button
                    className="hero-button"
                    onClick={() => navigate('/shop')}
                >
                    EXPLORE PRODUCTS
                </button>

            </div>

            {/* Right Side - Product Image */}
            <div className="hero-image">
                <img src={heroImage} alt="Collection of ShopEase products" />
            </div>

        </section>
    );
}

export default Hero;