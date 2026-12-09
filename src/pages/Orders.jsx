import { useState, useEffect } from 'react';
import { Package, Truck, CheckCircle, Clock, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Orders.css';

function Orders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem('orders')) || [];
    setOrders(savedOrders);
  }, []);

  function getStatusIcon(status) {
    switch (status?.toLowerCase()) {
      case 'delivered':
        return <CheckCircle size={18} />;
      case 'shipped':
        return <Truck size={18} />;
      case 'processing':
        return <Clock size={18} />;
      default:
        return <Package size={18} />;
    }
  }

  return (
    <section className="orders-page">
      <div className="orders-container">

        <div className="orders-header">
          <div>
            <p className="orders-label">YOUR ACCOUNT</p>
            <h1>My Orders</h1>
            <p>View and track all your purchases.</p>
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="orders-empty">
            <Package size={55} />
            <h2>No orders yet</h2>
            <p>
              You haven't placed any orders yet.
              Start shopping to see your purchases here.
            </p>

            <button onClick={() => navigate('/shop')}>
              Explore Products
            </button>
          </div>
        ) : (
          <div className="orders-list">

            {orders.map(order => (
              <div className="order-card" key={order.id}>

                <div className="order-card-header">
                  <div>
                    <span>ORDER ID</span>
                    <h3>{order.id}</h3>
                  </div>

                  <div className={`order-status ${order.status?.toLowerCase()}`}>
                    {getStatusIcon(order.status)}
                    {order.status || 'Placed'}
                  </div>
                </div>

                <div className="order-card-body">

                  <div className="order-info">
                    <span>Order Date</span>
                    <strong>{order.date || 'Not available'}</strong>
                  </div>

                  <div className="order-info">
                    <span>Items</span>
                    <strong>{order.items?.length || 0} Products</strong>
                  </div>

                  <div className="order-info">
                    <span>Total Amount</span>
                    <strong>
                      ₹{Number(order.total || 0).toLocaleString('en-IN')}
                    </strong>
                  </div>

                </div>

                <div className="order-card-footer">
                  <button
                    onClick={() =>
                      navigate(`/track-order?orderId=${encodeURIComponent(order.id)}`)
                    }
                  >
                    Track Order <ArrowRight size={16} />
                  </button>
                </div>

              </div>
            ))}

          </div>
        )}

      </div>
    </section>
  );
}

export default Orders;