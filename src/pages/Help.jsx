import { Link } from 'react-router-dom';
import { Mail, Phone, MessageCircle, Package, CreditCard, RotateCcw } from 'lucide-react';
import './Help.css';

function Help() {
    return (
        <section className="help-page">

            <div className="help-hero">
                <h1>How Can We Help You?</h1>
                <p>We're here to make your shopping experience easier.</p>
            </div>

            <div className="help-container">

                <h2>How can we assist you?</h2>

                <div className="help-cards">

                    <div className="help-card">
                        <Package size={30} />
                        <h3>Orders & Delivery</h3>
                        <p>Need help with your orders or delivery information?</p>
                        <Link to="/faq">Learn More</Link>
                    </div>

                    <div className="help-card">
                        <RotateCcw size={30} />
                        <h3>Returns & Refunds</h3>
                        <p>Questions about returns, exchanges or refunds?</p>
                        <Link to="/faq">Learn More</Link>
                    </div>

                    <div className="help-card">
                        <CreditCard size={30} />
                        <h3>Payments</h3>
                        <p>Having trouble with payments or checkout?</p>
                        <Link to="/faq">Learn More</Link>
                    </div>

                </div>

                <div className="contact-support">
                    <h2>Still Need Help?</h2>
                    <p>Get in touch with our customer support team.</p>

                    <div className="support-options">

                        <div>
                            <Mail size={22} />
                            <span>support@shopease.com</span>
                        </div>

                        <div>
                            <Phone size={22} />
                            <span>+91 98765 43210</span>
                        </div>

                        <div>
                            <MessageCircle size={22} />
                            <span>Customer Support</span>
                        </div>

                    </div>
                </div>

            </div>

        </section>
    );
}

export default Help;