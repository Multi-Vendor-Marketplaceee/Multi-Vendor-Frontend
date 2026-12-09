import { Mail, Phone, MapPin } from 'lucide-react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-container">

        {/* Brand Information */}
        <div className="footer-brand">
          <h2>ShopEase</h2>

          <p>
            Your one-stop destination for fashion, electronics,
            beauty, home essentials and much more.
            Discover amazing products from multiple sellers.
          </p>

          <div className="footer-socials">
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="Instagram">◎</a>
            <a href="#" aria-label="Twitter">𝕏</a>
            <a href="#" aria-label="YouTube">▶</a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/shop">Shop</a>
          <a href="/categories">Categories</a>
          <a href="/about">About Us</a>
          <a href="/contact">Contact Us</a>
        </div>

        {/* Customer Service */}
        <div className="footer-links">
          <h3>Customer Service</h3>
          <a href="/help">Help Center</a>
          <a href="/track-order">Track Order</a>
          <a href="/returns">Returns & Refunds</a>
          <a href="/faq">FAQs</a>
          <a href="/privacy">Privacy Policy</a>
        </div>

        {/* Contact Information */}
        <div className="footer-contact">
          <h3>Contact Us</h3>

          <p><Mail size={17} /> support@shopease.com</p>
          <p><Phone size={17} /> +91 98765 43210</p>
          <p><MapPin size={17} /> Bhubaneswar, Odisha, India</p>
        </div>

      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>© 2026 ShopEase. All rights reserved.</p>
        <p>Designed with care for a better shopping experience.</p>
      </div>

    </footer>
  );
}

export default Footer;