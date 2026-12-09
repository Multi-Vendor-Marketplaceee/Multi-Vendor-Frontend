import { useState } from 'react';
import { ArrowRight, CalendarDays, Clock, X } from 'lucide-react';
import './Blog.css';

const featuredArticle = {
    category: 'SHOPPING GUIDE',
    title: 'Your Guide to Smarter Shopping',
    description: 'Shopping is more than just buying products. Discover how to find the right products, make smarter choices and get more value from every purchase.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200',
    date: 'December 08, 2026',
    time: '6 min read',
    content: `Shopping is more than just buying products. It is about finding the right products at the right price.

Before making a purchase, take some time to compare products, check their features and read customer reviews.

Always look for quality, usefulness and value rather than choosing something just because it is on sale.

At ShopEase, we bring products from multiple categories and sellers together so you can explore different options in one place.

Smart shopping means making informed decisions and getting the best value from every purchase.`
};

const articles = [
    {
        category: 'FASHION',
        title: 'Fashion Trends You Should Not Miss This Season',
        description: 'Explore the latest styles and discover ways to upgrade your everyday wardrobe.',
        image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800',
        date: 'December 05, 2026',
        time: '5 min read',
        content: `Fashion is constantly evolving, but building a great wardrobe does not mean following every trend.

Start with versatile essentials that you can style in different ways. Experiment with colours, accessories and comfortable outfits that reflect your personality.

The best fashion choices are the ones that make you feel confident and comfortable.`
    },
    {
        category: 'TECHNOLOGY',
        title: 'Smart Gadgets That Make Everyday Life Easier',
        description: 'Discover useful gadgets that combine technology, convenience and style.',
        image: 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=800',
        date: 'December 03, 2026',
        time: '4 min read',
        content: `Technology has become an important part of everyday life.

From smart watches and wireless speakers to useful home gadgets, the right devices can make daily tasks easier and more convenient.

Before buying a gadget, consider its features, compatibility, battery life and whether it actually meets your needs.`
    },
    {
        category: 'BEAUTY',
        title: 'Simple Beauty Essentials for Your Daily Routine',
        description: 'A look at everyday beauty essentials worth adding to your collection.',
        image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800',
        date: 'December 01, 2026',
        time: '3 min read',
        content: `A simple beauty routine can be both effective and easy to maintain.

Focus on products that suit your personal needs. Everyday essentials might include skincare basics, moisturisers and products that help you feel confident.

Remember that a good routine is about consistency and choosing products that work for you.`
    }
];

function Blog() {
    const [selectedArticle, setSelectedArticle] = useState(null);

    return (
        <main className="blog-page">

            <section className="blog-hero">
                <p className="blog-eyebrow">THE SHOEASE JOURNAL</p>
                <h1>Ideas, Inspiration & <span>Everything Shopping.</span></h1>
                <p>
                    Explore the latest trends, shopping guides, product tips
                    and inspiration for your everyday life.
                </p>
            </section>

            <section className="blog-content">

                <div className="blog-section-heading">
                    <div>
                        <p className="blog-eyebrow">OUR LATEST STORIES</p>
                        <h2>Explore Our Blog</h2>
                    </div>
                </div>

                <div className="blog-featured">
                    <div className="featured-image">
                        <img src={featuredArticle.image} alt="Shopping collection" />
                    </div>

                    <div className="featured-content">
                        <span className="blog-category">{featuredArticle.category}</span>
                        <h2>{featuredArticle.title}</h2>
                        <p>{featuredArticle.description}</p>

                        <div className="blog-meta">
                            <span><CalendarDays size={15} /> {featuredArticle.date}</span>
                            <span><Clock size={15} /> {featuredArticle.time}</span>
                        </div>

                        <button
                            className="read-more-btn"
                            onClick={() => setSelectedArticle(featuredArticle)}
                        >
                            Read Article <ArrowRight size={17} />
                        </button>
                    </div>
                </div>

                <div className="blog-section-heading latest-heading">
                    <div>
                        <p className="blog-eyebrow">FRESHLY PUBLISHED</p>
                        <h2>Latest Articles</h2>
                    </div>
                </div>

                <div className="blog-grid">
                    {articles.map((article, index) => (
                        <article className="blog-card" key={index}>
                            <div className="blog-card-image">
                                <img src={article.image} alt={article.title} />
                            </div>

                            <div className="blog-card-content">
                                <span className="blog-category">{article.category}</span>
                                <h3>{article.title}</h3>
                                <p>{article.description}</p>

                                <div className="blog-meta">
                                    <span><CalendarDays size={14} /> {article.date}</span>
                                    <span><Clock size={14} /> {article.time}</span>
                                </div>

                                <button
                                    className="blog-read-link"
                                    onClick={() => setSelectedArticle(article)}
                                >
                                    Read More <ArrowRight size={15} />
                                </button>
                            </div>
                        </article>
                    ))}
                </div>

            </section>

            {/* Article Popup */}
            {selectedArticle && (
                <div
                    className="article-modal-overlay"
                    onClick={() => setSelectedArticle(null)}
                >
                    <div
                        className="article-modal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            className="article-close-btn"
                            onClick={() => setSelectedArticle(null)}
                            aria-label="Close article"
                        >
                            <X size={22} />
                        </button>

                        <img
                            src={selectedArticle.image}
                            alt={selectedArticle.title}
                            className="article-modal-image"
                        />

                        <div className="article-modal-content">
                            <span className="blog-category">
                                {selectedArticle.category}
                            </span>

                            <h2>{selectedArticle.title}</h2>

                            <div className="blog-meta">
                                <span><CalendarDays size={14} /> {selectedArticle.date}</span>
                                <span><Clock size={14} /> {selectedArticle.time}</span>
                            </div>

                            <p className="article-full-content">
                                {selectedArticle.content}
                            </p>
                        </div>
                    </div>
                </div>
            )}

        </main>
    );
}

export default Blog;