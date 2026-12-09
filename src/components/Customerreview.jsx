import { Star } from 'lucide-react';
import './Customerreview.css';

function CustomerReviews() {
  const reviews = [
    {
      id: 1,
      name: 'Priya Sharma',
      role: 'Verified Customer',
      review: 'Amazing shopping experience! The products were exactly as shown and delivery was quick. Definitely shopping here again.',
      image: 'https://i.pravatar.cc/150?img=47'
    },
    {
      id: 2,
      name: 'Rahul Verma',
      role: 'Verified Customer',
      review: 'Great collection of products at reasonable prices. The website is easy to use and checkout was very smooth.',
      image: 'https://i.pravatar.cc/150?img=12'
    },
    {
      id: 3,
      name: 'Ananya Das',
      role: 'Verified Customer',
      review: 'I love the variety available on ShopEase. Found everything I needed in one place. Highly recommended!',
      image: 'https://i.pravatar.cc/150?img=44'
    },
    {
      id: 4,
      name: 'Arjun Mehta',
      role: 'Verified Customer',
      review: 'Excellent customer support and a smooth shopping experience. The delivery was on time too!',
      image: 'https://i.pravatar.cc/150?img=13'
    }
  ];

  return (
    <section className="reviews-section">
      <div className="reviews-header">
        <p className="section-label">CUSTOMER FEEDBACK</p>
        <h2>What Our Customers Say</h2>
        <p className="reviews-description">
          Real experiences from people who shop with us.
        </p>
      </div>

      <div className="reviews-container">
        {reviews.map((review) => (
          <div className="review-card" key={review.id}>

            <div className="review-stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={17}
                  fill="#f5a623"
                  color="#f5a623"
                />
              ))}
            </div>

            <p className="review-text">"{review.review}"</p>

            <div className="review-customer">
              <img src={review.image} alt={review.name} />

              <div>
                <h3>{review.name}</h3>
                <p>{review.role}</p>
              </div>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}

export default CustomerReviews;