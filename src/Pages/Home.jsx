import { Link } from "react-router-dom";
import Productcard from "../Components/Productcard";
import productsData from "../data/products.json";

function Home() {
  return (
    <div>
      <div className="hero-content">
        <h1>Welcome to Shoe Hub</h1>
        <p>
          Your ultimate destination for premium, stylish, and futuristic footwear. 
          Step up your game with our exclusive drops and signature collections perfectly crafted for your vibe.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginBottom: '2rem' }}>
          <Link to="/register" className="btn-premium">
            Join the Club
          </Link>
          <Link to="/shop?category=drops" className="btn-premium-outline">
            View Drops
          </Link>
        </div>
      </div>

      <div id="featured" className="featured-section">
        <h2 className="section-title">Latest & Greatest Drops</h2>
        <div className="product-grid">
          {productsData.map(product => (
            <Productcard 
              key={product.id}
              id={product.id}
              title={product.title} 
              price={product.price} 
              image={product.image} 
            />
          ))}
        </div>
      </div>

      <div className="testimonial-section">
        <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '2rem' }}>WHAT'RE THEY SAYING?</h2>
        <div className="testimonial-scroll">
          <div className="testimonial-card">
            <div className="testimonial-image">
              <img src="https://www.wearcomet.com/cdn/shop/files/Lateral_b2ceddb3-badb-425c-9234-ac37f2ebf907_1.jpg" alt="Reviewer" />
            </div>
            <div className="testimonial-content">
              <div className="stars">★★★★★</div>
              <h3>"COMFORT MEETS COOL!"</h3>
              <p>I'm the guy who refuses to sit down at any event and these finally match my energy. Stood, walked, jumped around the whole day and there was no soreness after. The grip on these is solid too. Loved it.</p>
              <div className="reviewer-name">SANVID ✓</div>
            </div>
          </div>
          {/* Add a second one to show scroll effect */}
          <div className="testimonial-card">
            <div className="testimonial-image">
              <img src="https://www.wearcomet.com/cdn/shop/files/Lateral_1_-min_4c8e1b24-6b88-4f1f-b789-15d327668763.jpg" alt="Reviewer" />
            </div>
            <div className="testimonial-content">
              <div className="stars">★★★★★</div>
              <h3>"ABSOLUTELY FIRE"</h3>
              <p>Best sneakers I've ever owned. The design is completely unique and they turn heads everywhere I go. Plus, the comfort level is out of this world. Definitely getting another pair soon.</p>
              <div className="reviewer-name">ROHIT ✓</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;