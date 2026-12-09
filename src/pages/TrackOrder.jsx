import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Package,
  CreditCard,
  Truck,
  CheckCircle,
  Search
} from 'lucide-react';

import './TrackOrder.css';

const trackingSteps = [
  {
    status: 'Placed',
    description: 'Your order has been successfully placed.',
    icon: Package
  },
  {
    status: 'Processing',
    description: 'Your order is being prepared.',
    icon: CreditCard
  },
  {
    status: 'Shipped',
    description: 'Your order is on its way.',
    icon: Truck
  },
  {
    status: 'Delivered',
    description: 'Your order has been delivered.',
    icon: CheckCircle
  }
];

function TrackOrder() {
  const [searchParams] = useSearchParams();

  const [orderId, setOrderId] = useState(
    searchParams.get('orderId') || ''
  );

  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const initialOrderId = searchParams.get('orderId');

    if (initialOrderId) {
      findOrder(initialOrderId);
    }
  }, [searchParams]);

  function findOrder(id) {
    const savedOrders = JSON.parse(localStorage.getItem('orders')) || [];

    const foundOrder = savedOrders.find(
      item => String(item.id).toLowerCase() === String(id).trim().toLowerCase()
    );

    if (foundOrder) {
      setOrder(foundOrder);
      setOrderId(foundOrder.id);
      setError('');
    } else {
      setOrder(null);
      setError('No order found. Please check your Order ID.');
    }
  }

  function handleSearch(e) {
    e.preventDefault();

    if (!orderId.trim()) {
      setError('Please enter your Order ID.');
      setOrder(null);
      return;
    }

    findOrder(orderId);
  }

  const statusIndex = order
    ? trackingSteps.findIndex(
        step => step.status.toLowerCase() ===
          (order.status || 'Placed').toLowerCase()
      )
    : -1;

  return (
    <section className="track-page">
      <div className="track-container">

        <div className="track-heading">
          <p>ORDER INFORMATION</p>
          <h1>Track Your Order</h1>
          <span>Enter your order ID to check your delivery status.</span>
        </div>

        <form className="track-search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Enter your Order ID"
            value={orderId}
            onChange={e => setOrderId(e.target.value)}
          />

          <button type="submit">
            <Search size={18} />
            Track
          </button>
        </form>

        {error && (
          <p className="track-error">{error}</p>
        )}

        {order && (
          <div className="tracking-result">

            <div className="tracking-order-header">
              <div>
                <span>ORDER ID</span>
                <h2>{order.id}</h2>
              </div>

              <div className="tracking-current-status">
                {order.status || 'Placed'}
              </div>
            </div>

            <div className="tracking-details">
              <div>
                <span>Order Date</span>
                <strong>{order.date || 'Not available'}</strong>
              </div>

              <div>
                <span>Total Amount</span>
                <strong>
                  ₹{Number(order.total || 0).toLocaleString('en-IN')}
                </strong>
              </div>
            </div>

            <h3 className="tracking-title">Delivery Progress</h3>

            <div className="tracking-timeline">

              {trackingSteps.map((step, index) => {
                const Icon = step.icon;
                const completed = statusIndex >= index;

                return (
                  <div
                    className={`tracking-step ${completed ? 'completed' : ''}`}
                    key={step.status}
                  >
                    <div className="tracking-icon">
                      <Icon size={20} />
                    </div>

                    <div className="tracking-step-content">
                      <h4>{step.status}</h4>
                      <p>{step.description}</p>
                    </div>

                    {index !== trackingSteps.length - 1 && (
                      <div className="tracking-line"></div>
                    )}
                  </div>
                );
              })}

            </div>

          </div>
        )}

      </div>
    </section>
  );
}

export default TrackOrder;