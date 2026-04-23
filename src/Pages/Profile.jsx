import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase';
import { collection, query, where, getDocs, doc, updateDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';

function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Profile edit state
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [address, setAddress] = useState(user?.address || '');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    setName(user.name || '');
    setAddress(user.address || '');

    const fetchOrders = async () => {
      try {
        const q = query(collection(db, 'orders'), where('userId', '==', user.uid));
        const querySnapshot = await getDocs(q);
        const fetchedOrders = [];
        querySnapshot.forEach((doc) => {
          fetchedOrders.push({ id: doc.id, ...doc.data() });
        });
        // Sort orders by date descending
        fetchedOrders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        setOrders(fetchedOrders);
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user, navigate]);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const userRef = doc(db, 'users', user.uid);
      await updateDoc(userRef, {
        name,
        address
      });
      setIsEditing(false);
      // In a real app we'd update AuthContext state here too or let an onSnapshot listener handle it
    } catch (error) {
      console.error("Error updating profile:", error);
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!user) return null;

  return (
    <div className="profile-page" style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem' }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>My Account</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '3rem' }}>
        {/* Sidebar / Profile Info */}
        <div className="profile-card" style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', height: 'fit-content' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem', margin: '0 auto 1rem' }}>
              {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </div>
            <h3 style={{ margin: '0 0 0.5rem 0' }}>{user.name || 'User'}</h3>
            <p style={{ color: 'var(--text-light)', margin: 0 }}>{user.email}</p>
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid #eee', margin: '1.5rem 0' }} />

          {isEditing ? (
            <form onSubmit={handleSaveProfile}>
              <div className="input-group" style={{ marginBottom: '1rem' }}>
                <label>Full Name</label>
                <input 
                  type="text" 
                  className="premium-input" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  required 
                />
              </div>
              <div className="input-group" style={{ marginBottom: '1.5rem' }}>
                <label>Shipping Address</label>
                <textarea 
                  className="premium-input" 
                  value={address} 
                  onChange={(e) => setAddress(e.target.value)} 
                  rows="3"
                  placeholder="Enter your default shipping address"
                ></textarea>
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button type="button" className="btn-secondary w-100" onClick={() => setIsEditing(false)}>Cancel</button>
                <button type="submit" className="btn-premium w-100" disabled={saving}>
                  {saving ? 'Saving...' : 'Save'}
                </button>
              </div>
            </form>
          ) : (
            <div>
              <h4 style={{ marginBottom: '0.5rem' }}>Shipping Address</h4>
              <p style={{ color: 'var(--text-light)', marginBottom: '1.5rem', minHeight: '3rem' }}>
                {address || "No default address set."}
              </p>
              <button className="btn-secondary w-100" onClick={() => setIsEditing(true)} style={{ marginBottom: '1rem' }}>
                Edit Profile
              </button>
              <button className="btn-secondary w-100" onClick={handleLogout} style={{ color: '#ef4444', borderColor: '#fee2e2', background: '#fef2f2' }}>
                Sign Out
              </button>
            </div>
          )}
        </div>

        {/* Order History */}
        <div className="orders-section">
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Order History</h3>
          
          {loading ? (
            <p>Loading orders...</p>
          ) : orders.length === 0 ? (
            <div style={{ background: 'white', padding: '3rem', borderRadius: '12px', textAlign: 'center', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#ccc', marginBottom: '1rem' }}><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
              <h4 style={{ marginBottom: '0.5rem' }}>No orders yet</h4>
              <p style={{ color: 'var(--text-light)', marginBottom: '1.5rem' }}>When you place an order, it will appear here.</p>
              <button className="btn-premium" onClick={() => navigate('/shop')}>Start Shopping</button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {orders.map(order => (
                <div key={order.id} style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eee', paddingBottom: '1rem', marginBottom: '1rem' }}>
                    <div>
                      <span style={{ fontWeight: '600', display: 'block' }}>Order #{order.id.slice(0, 8).toUpperCase()}</span>
                      <span style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>
                        {new Date(order.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <div style={{ 
                      background: order.status === 'Delivered' ? '#dcfce7' : '#fef9c3', 
                      color: order.status === 'Delivered' ? '#166534' : '#854d0e',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '999px',
                      fontSize: '0.85rem',
                      fontWeight: '500'
                    }}>
                      {order.status || 'Processing'}
                    </div>
                  </div>
                  
                  {order.items.map((item, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                      <img src={item.image} alt={item.name} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px' }} />
                      <div style={{ flex: 1 }}>
                        <h5 style={{ margin: '0 0 0.25rem 0' }}>{item.name}</h5>
                        <p style={{ margin: 0, color: 'var(--text-light)', fontSize: '0.9rem' }}>Size: {item.size} | Qty: {item.quantity}</p>
                      </div>
                      <div style={{ fontWeight: '600' }}>
                        ₹{item.price * item.quantity}
                      </div>
                    </div>
                  ))}
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #eee', paddingTop: '1rem', marginTop: '0.5rem' }}>
                    <span style={{ color: 'var(--text-light)' }}>Total Amount</span>
                    <span style={{ fontSize: '1.2rem', fontWeight: '700' }}>₹{order.totalAmount}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;
