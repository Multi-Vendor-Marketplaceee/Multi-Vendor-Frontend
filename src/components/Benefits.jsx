import {
  Truck,
  RefreshCcw,
  ShieldCheck,
  Headphones
} from 'lucide-react';

import './Benefits.css';

function Benefits() {
  const benefits = [
    {
      id: 1,
      icon: Truck,
      title: 'Free Shipping',
      description: 'On all orders above ₹999'
    },
    {
      id: 2,
      icon: RefreshCcw,
      title: 'Easy Returns',
      description: 'Hassle-free return policy'
    },
    {
      id: 3,
      icon: ShieldCheck,
      title: 'Secure Payments',
      description: '100% safe and secure checkout'
    },
    {
      id: 4,
      icon: Headphones,
      title: '24/7 Support',
      description: 'Here to help you anytime'
    }
  ];

  return (
    <section className="benefits-section">
      <div className="benefits-container">
        {benefits.map((benefit) => {
          const Icon = benefit.icon;

          return (
            <div className="benefit-item" key={benefit.id}>
              <div className="benefit-icon">
                <Icon size={28} />
              </div>

              <div className="benefit-info">
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Benefits;