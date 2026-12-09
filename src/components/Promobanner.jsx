import { useNavigate } from 'react-router-dom';
import './PromoBanner.css';

function PromoBanner() {
  const navigate = useNavigate();

  return (
    <section className="promo-banner" id="deals">
      <div className="promo-content">
        <p className="promo-label">LIMITED TIME OFFER</p>

        <h2>Up to 40% OFF</h2>

        <h3>On Home Appliances</h3>

        <p>
          Upgrade your home with amazing deals on everyday essentials.
        </p>

        <button
          className="promo-button"
          onClick={() => navigate('/shop?category=Home%20%26%20Kitchen')}
        >
          SHOP NOW
        </button>
      </div>

      <div className="promo-image">
        <img
          src="https://afzalelectronics.com/cdn/shop/files/home-appliances-1080x1080.png?crop=center&height=2048&v=1754121492&width=2048"
          alt="Home appliances collection"
        />
      </div>
    </section>
  );
}

export default PromoBanner;
