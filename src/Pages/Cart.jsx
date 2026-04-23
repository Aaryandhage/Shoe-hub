import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';

function Cart() {
  const { cartItems, updateQuantity, removeFromCart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [showRazorpay, setShowRazorpay] = useState(false);
  const [paymentDone, setPaymentDone] = useState(false);
  const [paymentState, setPaymentState] = useState('idle');

  const handlePayment = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setShowRazorpay(true);
    setPaymentState('methods');
  };

  const simulatePayment = () => {
    setPaymentState('processing');

    setTimeout(async () => {
      try {
        // Save order to Firestore
        await addDoc(collection(db, 'orders'), {
          userId: user.uid,
          items: cartItems,
          totalAmount: cartTotal,
          status: 'Processing',
          createdAt: new Date().toISOString()
        });

        clearCart();
        setPaymentState('success');

        setTimeout(() => {
          setShowRazorpay(false);
          setPaymentDone(true);
        }, 1500);

      } catch (error) {
        console.error("Error creating order", error);
        alert("Failed to process order. Please try again.");
        setShowRazorpay(false);
      }
    }, 2000);
  };

  if (paymentDone) {
    return (
      <div className="cart-page">
        <h2 style={{ textAlign: 'left', marginBottom: '2rem', fontSize: '2rem' }}>Your Bag</h2>
        <div className="payment-success">
          <div className="icon-wrapper">
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3>Payment Successful!</h3>
          <p style={{ maxWidth: '400px', margin: '0 auto 2rem' }}>
            Your order has been confirmed. You can track its status in your Profile.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link to="/profile" className="btn-secondary">View Orders</Link>
            <Link to="/" className="btn-premium">Continue Shopping</Link>
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <h2 style={{ textAlign: 'left', marginBottom: '2rem', fontSize: '2rem' }}>Your Bag</h2>
        <div style={{ textAlign: 'center', padding: '4rem 2rem', background: 'white', borderRadius: '12px' }}>
          <h3 style={{ marginBottom: '1rem' }}>Your cart is empty</h3>
          <Link to="/shop" className="btn-premium">Browse Drops</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h2 style={{ textAlign: 'left', marginBottom: '2rem', fontSize: '2rem' }}>Your Bag</h2>

      <div className="cart-container">
        <div className="cart-items">
          {cartItems.map((item, index) => (
            <div className="cart-item" key={index}>
              <img src={item.image} alt={item.name} />
              <div className="item-details">
                <h3>{item.name}</h3>
                <p>Size: {item.size}</p>
                <div className="qty-selector">
                  <span onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}>-</span>
                  <span>{item.quantity}</span>
                  <span onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}>+</span>
                </div>
                <button 
                  onClick={() => removeFromCart(item.id, item.size)}
                  style={{ background: 'none', border: 'none', color: '#ef4444', textDecoration: 'underline', cursor: 'pointer', padding: '0', marginTop: '0.5rem', fontSize: '0.9rem' }}
                >
                  Remove
                </button>
              </div>
              <div className="item-price">₹{item.price * item.quantity}</div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3 style={{ marginBottom: '1.5rem' }}>Order Summary</h3>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>₹{cartTotal}</span>
          </div>
          <div className="summary-row">
            <span>Estimated Shipping</span>
            <span style={{ color: '#10b981' }}>Free</span>
          </div>
          <div className="summary-row">
            <span>Taxes</span>
            <span>₹0.00</span>
          </div>
          <div className="summary-row total-row">
            <span>Total</span>
            <span>₹{cartTotal}</span>
          </div>
          <button className="btn-premium w-100" onClick={handlePayment} style={{ marginTop: '1.5rem' }}>
            Proceed to Checkout
          </button>
        </div>
      </div>

      {showRazorpay && (
        <div className="razorpay-overlay">
          <div className="razorpay-modal">
            <div className="rzp-header">
              <div className="rzp-logo">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15l-4-4 1.41-1.41L11 14.17l6.59-6.59L19 9l-8 8z" /></svg>
                Razorpay Checkout Demo
              </div>
              {paymentState === 'methods' && (
                <button className="rzp-close" onClick={() => setShowRazorpay(false)}>✕</button>
              )}
            </div>
            <div className="rzp-body">
              {paymentState === 'methods' && (
                <>
                  <div className="rzp-amount-box">
                    <p>Amount to pay</p>
                    <h2>₹{cartTotal}</h2>
                  </div>
                  <div className="payment-methods">
                    <button className="method-btn" onClick={simulatePayment}>
                      💳 Pay with Card
                    </button>
                    <button className="method-btn" onClick={simulatePayment}>
                      📱 Pay via UPI
                    </button>
                    <button className="method-btn" onClick={simulatePayment}>
                      🏦 Netbanking
                    </button>
                  </div>
                </>
              )}

              {paymentState === 'processing' && (
                <div className="rzp-processing">
                  <div className="rzp-spinner"></div>
                  <h3 style={{ fontSize: '1.25rem' }}>Processing Payment...</h3>
                  <p>Please do not close this window</p>
                </div>
              )}

              {paymentState === 'success' && (
                <div className="rzp-success">
                  <div className="rzp-check">✓</div>
                  <h3 style={{ fontSize: '1.5rem', margin: 0 }}>Payment Successful</h3>
                  <p style={{ marginTop: '0.5rem' }}>Redirecting to merchant...</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
