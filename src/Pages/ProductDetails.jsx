import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import productsData from "../data/products.json";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { db } from '../firebase';
import { collection, addDoc, query, where, getDocs, orderBy } from 'firebase/firestore';

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState(null);
  
  // Reviews state
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);

  const product = productsData.find((p) => p.id === parseInt(id));

  useEffect(() => {
    if (!product) return;
    
    const fetchReviews = async () => {
      try {
        const q = query(
          collection(db, 'reviews'), 
          where('productId', '==', product.id)
        );
        const querySnapshot = await getDocs(q);
        const fetchedReviews = [];
        querySnapshot.forEach((doc) => {
          fetchedReviews.push({ id: doc.id, ...doc.data() });
        });
        // Sort manually by date
        fetchedReviews.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        setReviews(fetchedReviews);
      } catch (error) {
        console.error("Error fetching reviews:", error);
      }
    };
    fetchReviews();
  }, [product]);

  if (!product) {
    return <div className="text-center mt-5"><h2>Product not found</h2></div>;
  }

  const handleAddToCart = () => {
    if (!user) {
      alert("You need to login first to add items to your cart!");
      navigate("/login");
      return;
    }
    
    if (!selectedSize) {
      alert("Please select a size first!");
      return;
    }

    addToCart({
      id: product.id,
      name: product.title,
      price: product.price,
      image: product.image
    }, selectedSize);
    
    // Add brief success feedback
    const btn = document.getElementById('add-btn');
    if (btn) {
      const originalText = btn.innerText;
      btn.innerText = "Added to Cart!";
      btn.style.backgroundColor = "#10b981";
      setTimeout(() => {
        btn.innerText = originalText;
        btn.style.backgroundColor = "";
      }, 2000);
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!user) return alert("Please login to submit a review.");
    if (!comment.trim()) return alert("Please write a comment.");

    setSubmittingReview(true);
    try {
      const newReview = {
        productId: product.id,
        userId: user.uid,
        userName: user.name || "Anonymous",
        rating,
        comment,
        createdAt: new Date().toISOString()
      };
      const docRef = await addDoc(collection(db, 'reviews'), newReview);
      setReviews([{ id: docRef.id, ...newReview }, ...reviews]);
      setComment("");
      setRating(5);
    } catch (error) {
      console.error("Error submitting review:", error);
      alert("Failed to submit review.");
    } finally {
      setSubmittingReview(false);
    }
  };

  const avgRating = reviews.length > 0 
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : 0;

  return (
    <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem', maxWidth: '1200px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center', marginBottom: '4rem' }}>
        
        {/* Image Section */}
        <div className="product-img-wrapper" style={{ height: '600px', background: 'rgba(255,255,255,0.05)', borderRadius: '2rem' }}>
          <img 
            src={product.image} 
            alt={product.title} 
            style={{ width: '90%', height: 'auto', filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.5))' }}
          />
        </div>

        {/* Details Section */}
        <div>
          <h1 style={{ fontSize: '3rem', marginBottom: '0.5rem', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {product.title}
          </h1>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <span style={{ color: '#fbbf24', fontSize: '1.2rem' }}>★ {avgRating > 0 ? avgRating : 'New'}</span>
            <span style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>({reviews.length} reviews)</span>
          </div>

          <h2 style={{ fontSize: '2rem', color: 'var(--text-main)', marginBottom: '1.5rem' }}>
            ₹{product.price}
          </h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '2.5rem', lineHeight: '1.6' }}>
            {product.description}
          </p>

          <div style={{ marginBottom: '2.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--text-main)' }}>Select Size (UK)</h3>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              {[6, 7, 8, 9, 10, 11].map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className="btn-premium-outline"
                  style={{
                    padding: '0.5rem 1.25rem',
                    background: selectedSize === size ? 'var(--primary)' : 'transparent',
                    borderColor: selectedSize === size ? 'var(--primary)' : 'var(--border)',
                    color: selectedSize === size ? 'white' : 'var(--text-main)'
                  }}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <button 
            id="add-btn"
            className="btn-premium" 
            style={{ width: '100%', padding: '1.25rem', fontSize: '1.2rem', transition: 'background-color 0.3s' }}
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>
        </div>

      </div>

      {/* Reviews Section */}
      <div style={{ borderTop: '1px solid #eee', paddingTop: '3rem' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Customer Reviews</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '4rem' }}>
          {/* Write Review */}
          <div>
            <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>Write a Review</h3>
            {user ? (
              <form onSubmit={handleSubmitReview} style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Rating</label>
                  <select 
                    className="premium-input"
                    value={rating} 
                    onChange={(e) => setRating(Number(e.target.value))}
                  >
                    <option value="5">5 - Excellent</option>
                    <option value="4">4 - Good</option>
                    <option value="3">3 - Average</option>
                    <option value="2">2 - Poor</option>
                    <option value="1">1 - Terrible</option>
                  </select>
                </div>
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Your Review</label>
                  <textarea 
                    className="premium-input"
                    rows="4" 
                    placeholder="What did you think about these shoes?"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    required
                  ></textarea>
                </div>
                <button type="submit" className="btn-premium w-100" disabled={submittingReview}>
                  {submittingReview ? 'Submitting...' : 'Submit Review'}
                </button>
              </form>
            ) : (
              <div style={{ background: '#f8fafc', padding: '2rem', borderRadius: '12px', textAlign: 'center' }}>
                <p style={{ marginBottom: '1rem' }}>Please log in to share your thoughts.</p>
                <button className="btn-secondary" onClick={() => navigate('/login')}>Sign In</button>
              </div>
            )}
          </div>

          {/* Review List */}
          <div>
            {reviews.length === 0 ? (
              <p style={{ color: 'var(--text-light)', fontStyle: 'italic' }}>No reviews yet. Be the first to review!</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {reviews.map(review => (
                  <div key={review.id} style={{ borderBottom: '1px solid #eee', paddingBottom: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                      <span style={{ fontWeight: '600', fontSize: '1.1rem' }}>{review.userName}</span>
                      <span style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>
                        {new Date(review.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <div style={{ color: '#fbbf24', marginBottom: '0.5rem' }}>
                      {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                    </div>
                    <p style={{ margin: 0, color: 'var(--text-main)', lineHeight: '1.5' }}>
                      {review.comment}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
