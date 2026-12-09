import { useState } from 'react';
import {
    Mail,
    Phone,
    MapPin,
    Clock,
    Send
} from 'lucide-react';

import './Contact.css';

function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const [submitted, setSubmitted] = useState(false);

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }

    function handleSubmit(e) {
        e.preventDefault();

        setSubmitted(true);

        setFormData({
            name: '',
            email: '',
            subject: '',
            message: ''
        });
    }

    return (
        <main className="contact-page">

            {/* Hero */}
            <section className="contact-hero">
                <p className="contact-eyebrow">WE'RE HERE TO HELP</p>
                <h1>Get in <span>Touch</span></h1>
                <p>
                    Have a question or need assistance?
                    We'd love to hear from you.
                </p>
            </section>

            {/* Contact Content */}
            <section className="contact-container">

                <div className="contact-info">
                    <p className="contact-eyebrow">CONTACT INFORMATION</p>
                    <h2>Let's Talk</h2>

                    <p className="contact-description">
                        Whether you have questions about an order,
                        products or anything else, our team is ready
                        to help.
                    </p>

                    <div className="contact-info-item">
                        <div className="contact-icon">
                            <Mail size={21} />
                        </div>
                        <div>
                            <h4>Email Us</h4>
                            <p>support@shopease.com</p>
                        </div>
                    </div>

                    <div className="contact-info-item">
                        <div className="contact-icon">
                            <Phone size={21} />
                        </div>
                        <div>
                            <h4>Call Us</h4>
                            <p>+91 98765 43210</p>
                        </div>
                    </div>

                    <div className="contact-info-item">
                        <div className="contact-icon">
                            <MapPin size={21} />
                        </div>
                        <div>
                            <h4>Visit Us</h4>
                            <p>Bhubaneswar, Odisha, India</p>
                        </div>
                    </div>

                    <div className="contact-info-item">
                        <div className="contact-icon">
                            <Clock size={21} />
                        </div>
                        <div>
                            <h4>Working Hours</h4>
                            <p>Monday - Saturday, 9 AM - 6 PM</p>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="contact-form-container">
                    <h2>Send Us a Message</h2>
                    <p>Fill out the form and we'll get back to you.</p>

                    {submitted && (
                        <div className="contact-success">
                            Thank you! Your message has been submitted.
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

                        <div className="contact-form-row">
                            <div className="contact-field">
                                <label>Your Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Enter your name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="contact-field">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="contact-field">
                            <label>Subject</label>
                            <input
                                type="text"
                                name="subject"
                                placeholder="What is this regarding?"
                                value={formData.subject}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="contact-field">
                            <label>Your Message</label>
                            <textarea
                                name="message"
                                rows="5"
                                placeholder="Write your message here..."
                                value={formData.message}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button type="submit" className="contact-submit-btn">
                            Send Message <Send size={17} />
                        </button>

                    </form>
                </div>

            </section>

        </main>
    );
}

export default Contact;