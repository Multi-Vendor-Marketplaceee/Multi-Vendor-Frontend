import { useState } from 'react';
import { MessageCircle, X, Send, Bot, Phone, Mail } from 'lucide-react';
import './Chatbot.css';

function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState('');

    const [messages, setMessages] = useState([
        {
            text: 'Hi! Welcome to ShopEase. How can I help you today?',
            sender: 'bot'
        }
    ]);

    const suggestions = [
        'How do I place an order?',
        'What are the shipping charges?',
        'When will I get my refund?',
        'I want to talk to a human agent'
    ];

    // Generate responses
    function getBotResponse(question) {
        const message = question.toLowerCase();

        if (
            message.includes('refund') ||
            message.includes('money back')
        ) {
            return 'Once your returned product is picked up, your refund will be processed within 2–3 business days.';
        }

        if (
            message.includes('return') ||
            message.includes('exchange')
        ) {
            return 'You can request a return through our customer support team. Once the product is picked up, your refund will be processed within 2–3 business days.';
        }

        if (
            message.includes('human') ||
            message.includes('agent') ||
            message.includes('real person') ||
            message.includes('call me')
        ) {
            return 'Of course! Would you like our customer support agent to call you, or would you prefer to contact us through email?';
        }

        if (
            message.includes('order') ||
            message.includes('buy')
        ) {
            return 'Browse our products, add your favourite items to the cart and proceed to checkout to place your order.';
        }

        if (
            message.includes('shipping') ||
            message.includes('delivery')
        ) {
            return 'ShopEase offers free shipping on orders above ₹999.';
        }

        if (
            message.includes('wishlist') ||
            message.includes('heart')
        ) {
            return 'Click the heart icon on any product to save it to your Wishlist. You can access your saved products anytime.';
        }

        if (
            message.includes('payment') ||
            message.includes('pay')
        ) {
            return 'You can review the available payment options during checkout. Payment integration is currently being developed.';
        }

        if (
            message.includes('hello') ||
            message.includes('hi')
        ) {
            return 'Hello! Welcome to ShopEase. What would you like help with?';
        }

        if (
            message.includes('contact') ||
            message.includes('support') ||
            message.includes('help')
        ) {
            return 'You can reach our support team at support@shopease.com or call +91 98765 43210.';
        }

        return 'Sorry, I could not understand your question. Would you like to speak with a customer support agent?';
    }

    // Send message
    function sendMessage(text = input) {
        if (!text.trim()) return;

        const userMessage = {
            text: text,
            sender: 'user'
        };

        const response = getBotResponse(text);

        const botMessage = {
            text: response,
            sender: 'bot',
            showAgentOptions:
                response.includes('Would you like') ||
                response.includes('speak with a customer')
        };

        setMessages(previous => [
            ...previous,
            userMessage,
            botMessage
        ]);

        setInput('');
    }

    // Request a callback
    function requestCall() {
        setMessages(previous => [
            ...previous,
            {
                text: 'Your callback request has been noted in this demo! Our support team would contact you shortly.',
                sender: 'bot'
            }
        ]);
    }

    return (
        <div className="chatbot-container">

            {!isOpen && (
                <button
                    className="chatbot-toggle"
                    onClick={() => setIsOpen(true)}
                >
                    <MessageCircle size={26} />
                </button>
            )}

            {isOpen && (
                <div className="chatbot-window">

                    {/* Header */}
                    <div className="chatbot-header">

                        <div className="chatbot-title">
                            <Bot size={24} />

                            <div>
                                <h3>ShopEase Support</h3>
                                <span>We're here to help!</span>
                            </div>
                        </div>

                        <button
                            className="chatbot-close"
                            onClick={() => setIsOpen(false)}
                        >
                            <X size={22} />
                        </button>

                    </div>

                    {/* Messages */}
                    <div className="chatbot-messages">

                        {messages.map((message, index) => (
                            <div key={index}>

                                <div className={`chat-message ${message.sender}`}>
                                    {message.text}
                                </div>

                                {/* Human agent options */}
                                {message.showAgentOptions && (
                                    <div className="agent-options">

                                        <button onClick={requestCall}>
                                            <Phone size={15} />
                                            Request a Call
                                        </button>

                                        <a href="mailto:support@shopease.com">
                                            <Mail size={15} />
                                            Email Support
                                        </a>

                                    </div>
                                )}

                            </div>
                        ))}

                        {/* Quick suggestions */}
                        {messages.length === 1 && (
                            <div className="chat-suggestions">

                                <p>Quick questions:</p>

                                {suggestions.map((question, index) => (
                                    <button
                                        key={index}
                                        onClick={() => sendMessage(question)}
                                    >
                                        {question}
                                    </button>
                                ))}

                            </div>
                        )}

                    </div>

                    {/* Input */}
                    <form
                        className="chatbot-input"
                        onSubmit={(e) => {
                            e.preventDefault();
                            sendMessage();
                        }}
                    >

                        <input
                            type="text"
                            placeholder="Type your message..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                        />

                        <button type="submit">
                            <Send size={19} />
                        </button>

                    </form>

                </div>
            )}

        </div>
    );
}

export default Chatbot;