import { useState } from 'react';
import './FAQ.css';

function FAQ() {

    const [activeIndex, setActiveIndex] = useState(null);

    const questions = [
        {
            question: 'How can I place an order?',
            answer: 'Browse our products, add your favourite items to the cart, proceed to checkout and enter your delivery details to place your order.'
        },
        {
            question: 'How can I add products to my wishlist?',
            answer: 'Click the heart icon on any product. The product will be saved in your wishlist so you can access it later.'
        },
        {
            question: 'What payment methods are accepted?',
            answer: 'Available payment methods will be displayed during checkout. Payment gateway integration will be available once our payment system is connected.'
        },
        {
            question: 'How much does delivery cost?',
            answer: 'We offer free shipping on orders above ₹999.'
        },
        {
            question: 'Can I cancel my order?',
            answer: 'Order cancellation options will depend on the order status and will be available once order management is connected.'
        },
        {
            question: 'How can I return a product?',
            answer: 'Please contact our customer support team for assistance with returns and exchanges.'
        },
        {
            question: 'How can I contact customer support?',
            answer: 'You can reach us at support@shopease.com or call +91 98765 43210.'
        },
        {
            question: 'Can I save products for later?',
            answer: 'Yes! Use the wishlist feature to save products and access them whenever you want.'
        }
    ];

    function toggleFAQ(index) {
        setActiveIndex(activeIndex === index ? null : index);
    }

    return (
        <section className="faq-page">

            <div className="faq-hero">
                <h1>Frequently Asked Questions</h1>
                <p>Find answers to common questions about ShopEase.</p>
            </div>

            <div className="faq-container">

                {questions.map((item, index) => (

                    <div className="faq-item" key={index}>

                        <button
                            className="faq-question"
                            onClick={() => toggleFAQ(index)}
                        >
                            <span>{item.question}</span>

                            <span className="faq-icon">
                                {activeIndex === index ? '−' : '+'}
                            </span>
                        </button>

                        {activeIndex === index && (
                            <div className="faq-answer">
                                {item.answer}
                            </div>
                        )}

                    </div>

                ))}

            </div>

        </section>
    );
}

export default FAQ;