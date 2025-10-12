import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import orderService from '../services/orderService';
import './Cart.css';

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, getTotalPrice, clearCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showAddressModal, setShowAddressModal] = useState(false);
  
  // Address form state
  const [address, setAddress] = useState({
    street: '',
    city: '',
    state: '',
    zipCode: '',
    phone: ''
  });

  const handleCheckout = () => {
    if (!isAuthenticated) {
      alert('⚠️ Please login to proceed with checkout');
      navigate('/login');
      return;
    }
    
    if (cartItems.length === 0) {
      alert('⚠️ Your cart is empty!');
      return;
    }

    setShowAddressModal(true);
  };

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setAddress(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    
    // Validate all fields
    const { street, city, state, zipCode, phone } = address;
    
    if (!street || !city || !state || !zipCode || !phone) {
      alert('⚠️ Please fill in all address fields');
      return;
    }

    setLoading(true);

    try {
      // Format delivery address
      const deliveryAddress = `${street}, ${city}, ${state} ${zipCode}. Phone: ${phone}`;

      // Calculate totals
      const subtotal = getTotalPrice();
      const deliveryFee = 5;
      const tax = subtotal * 0.1;
      const total = subtotal + deliveryFee + tax;

      // Format items for backend
      const formattedItems = cartItems.map(item => ({
        dish: item._id || item.id,
        name: item.name,
        quantity: item.quantity,
        price: item.price
      }));

      // Create order data
      const orderData = {
        items: formattedItems,
        totalAmount: parseFloat(total.toFixed(2)),
        deliveryAddress: deliveryAddress
      };

      console.log('🛒 Placing order...', orderData);

      // Send to backend
      const result = await orderService.createOrder(orderData);

      console.log('✅ Order placed successfully:', result);

      // Show success message
      alert(`✅ Order Saved Successfully!\n\nOrder ID: ${result.orderId}\nTotal: $${total.toFixed(2)}\n\nYou can view your order in "My Orders" section.`);

      // Clear cart and close modal
      clearCart();
      setShowAddressModal(false);
      setAddress({ street: '', city: '', state: '', zipCode: '', phone: '' });

      // Navigate to orders page
      navigate('/orders');

    } catch (error) {
      console.error('❌ Place order error:', error);
      alert('❌ Failed to place order: ' + error);
    } finally {
      setLoading(false);
    }
  };

  const handleCloseModal = () => {
    if (!loading) {
      setShowAddressModal(false);
      setAddress({ street: '', city: '', state: '', zipCode: '', phone: '' });
    }
  };

  // Empty cart view
  if (cartItems.length === 0) {
    return (
      <div className="cart-empty">
        <div className="empty-cart-content">
          <div className="empty-cart-icon">🛒</div>
          <h2>Your Cart is Empty</h2>
          <p>Add some delicious dishes to your cart!</p>
          <button onClick={() => navigate('/menu')} className="btn btn-primary">
            Browse Menu
          </button>
        </div>
      </div>
    );
  }

  // Calculate totals
  const subtotal = getTotalPrice();
  const deliveryFee = 5;
  const tax = subtotal * 0.1;
  const total = subtotal + deliveryFee + tax;

  return (
    <div className="cart-page">
      <div className="container">
        <h1 className="page-title">🛒 Shopping Cart</h1>
        
        <div className="cart-layout">
          {/* Cart Items */}
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item.id || item._id} className="cart-item">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="cart-item-image"
                  onError={(e) => e.target.src = 'https://via.placeholder.com/120'}
                />
                <div className="cart-item-details">
                  <h3>{item.name}</h3>
                  <p className="item-category">{item.category}</p>
                  <p className="item-price">${item.price.toFixed(2)}</p>
                </div>
                <div className="cart-item-actions">
                  <div className="quantity-control">
                    <button onClick={() => updateQuantity(item.id || item._id, item.quantity - 1)}>
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id || item._id, item.quantity + 1)}>
                      +
                    </button>
                  </div>
                  <button 
                    className="remove-btn" 
                    onClick={() => removeFromCart(item.id || item._id)}
                  >
                    🗑️ Remove
                  </button>
                </div>
                <div className="cart-item-total">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="cart-summary">
            <h2>Order Summary</h2>
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Delivery Fee:</span>
              <span>${deliveryFee.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Tax (10%):</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-row total">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button 
              onClick={handleCheckout} 
              className="btn btn-primary checkout-btn"
            >
              🚀 Proceed to Checkout
            </button>
            <button 
              onClick={clearCart} 
              className="btn btn-secondary clear-btn"
            >
              🗑️ Clear Cart
            </button>
          </div>
        </div>
      </div>

      {/* Address Modal */}
      {showAddressModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>📍 Delivery Address</h2>
              <button 
                className="modal-close" 
                onClick={handleCloseModal}
                disabled={loading}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handlePlaceOrder} className="address-form">
              <div className="form-group">
                <label>Street Address *</label>
                <input
                  type="text"
                  name="street"
                  value={address.street}
                  onChange={handleAddressChange}
                  placeholder="123 Main Street, Apt 4B"
                  required
                  disabled={loading}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>City *</label>
                  <input
                    type="text"
                    name="city"
                    value={address.city}
                    onChange={handleAddressChange}
                    placeholder="New York"
                    required
                    disabled={loading}
                  />
                </div>

                <div className="form-group">
                  <label>State *</label>
                  <input
                    type="text"
                    name="state"
                    value={address.state}
                    onChange={handleAddressChange}
                    placeholder="NY"
                    required
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>ZIP Code *</label>
                  <input
                    type="text"
                    name="zipCode"
                    value={address.zipCode}
                    onChange={handleAddressChange}
                    placeholder="10001"
                    required
                    disabled={loading}
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={address.phone}
                    onChange={handleAddressChange}
                    placeholder="(555) 123-4567"
                    required
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="order-preview">
                <h4>Order Total: ${total.toFixed(2)}</h4>
                <p>{cartItems.length} item(s)</p>
              </div>

              <div className="modal-actions">
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? '⏳ Placing Order...' : '✅ Place Order'}
                </button>
                <button 
                  type="button"
                  onClick={handleCloseModal} 
                  className="btn btn-secondary"
                  disabled={loading}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;