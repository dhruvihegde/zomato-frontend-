import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import orderService from '../services/orderService';
import './Orders.css';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    fetchOrders();
  }, [isAuthenticated, navigate]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const data = await orderService.getUserOrders();
      setOrders(data);
      setError('');
    } catch (err) {
      setError('Failed to load orders');
      console.error('Error fetching orders:', err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return '#ff9800';
      case 'confirmed': return '#2196f3';
      case 'preparing': return '#9c27b0';
      case 'delivered': return '#4caf50';
      case 'cancelled': return '#f44336';
      default: return '#666';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending': return '⏳';
      case 'confirmed': return '✅';
      case 'preparing': return '👨‍🍳';
      case 'delivered': return '🚚';
      case 'cancelled': return '❌';
      default: return '📦';
    }
  };

  if (loading) {
    return (
      <div className="orders-page">
        <div className="container">
          <div className="loading-container">
            <div className="spinner"></div>
            <h2>Loading your orders...</h2>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <div className="orders-header">
        <h1>My Orders</h1>
        <p>Track and view your order history</p>
      </div>

      <div className="container">
        {error && (
          <div className="error-banner">
            <p>{error}</p>
            <button onClick={fetchOrders} className="btn btn-primary">Retry</button>
          </div>
        )}
        
        {orders.length === 0 ? (
          <div className="no-orders">
            <div className="no-orders-icon">📦</div>
            <h2>No Orders Yet</h2>
            <p>Start ordering your favorite dishes!</p>
            <button onClick={() => navigate('/menu')} className="btn btn-primary">
              Browse Menu
            </button>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map(order => (
              <div key={order._id} className="order-card">
                <div className="order-header">
                  <div className="order-info">
                    <h3>
                      {getStatusIcon(order.status)} Order #{order._id.slice(-8)}
                    </h3>
                    <p className="order-date">
                      📅 {new Date(order.createdAt).toLocaleString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                  <div 
                    className="order-status" 
                    style={{ backgroundColor: getStatusColor(order.status) }}
                  >
                    {order.status.toUpperCase()}
                  </div>
                </div>
                
                <div className="order-items">
                  <h4>📦 Items Ordered:</h4>
                  {order.items.map((item, index) => (
                    <div key={index} className="order-item">
                      <span className="item-name">
                        • {item.name}
                      </span>
                      <span className="item-details">
                        x{item.quantity} - ${item.price.toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="order-address">
                  <h4>📍 Delivery Address:</h4>
                  <p>{order.deliveryAddress}</p>
                </div>
                
                <div className="order-footer">
                  <div className="order-payment">
                    <span className={`payment-status ${order.paymentStatus}`}>
                      {order.paymentStatus === 'paid' ? '💳 Paid' : '💰 Payment Pending'}
                    </span>
                  </div>
                  <div className="order-total">
                    <span>Total Amount:</span>
                    <strong>${parseFloat(order.totalAmount).toFixed(2)}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;