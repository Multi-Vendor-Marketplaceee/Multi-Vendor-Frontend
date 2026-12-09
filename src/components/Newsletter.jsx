import { Send } from 'lucide-react';
import './Newsletter.css';

function Newsletter() {
  return (
    <section className="newsletter-section">
      <div className="newsletter-content">
        <p className="newsletter-label">STAY IN THE LOOP</p>

        <h2>Stay Updated with ShopEase</h2>

        <p>
          Subscribe to our newsletter and be the first to know about
          new arrivals, exclusive offers and exciting deals.
        </p>

        <form className="newsletter-form">
          <input
            type="email"
            placeholder="Enter your email address"
            required
          />

          <button type="submit">
            Subscribe
            <Send size={16} />
          </button>
        </form>

        <span className="newsletter-note">
          We respect your privacy. Unsubscribe anytime.
        </span>
      </div>
    </section>
  );
}

export default Newsletter;