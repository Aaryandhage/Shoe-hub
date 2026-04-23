import React from 'react';

function About() {
  return (
    <div className="about-page" style={{ paddingTop: '4rem', paddingBottom: '4rem', maxWidth: '1000px', margin: '0 auto', padding: '2rem' }}>
      
      {/* Hero Section */}
      <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Redefining Streetwear
        </h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto', lineHeight: '1.6' }}>
          Welcome to Shoe Hub, the ultimate destination for premium sneaker drops. We believe that footwear is more than just fashion—it's a statement, a culture, and a lifestyle.
        </p>
      </div>

      {/* Grid Section */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center', marginBottom: '5rem' }}>
        <div>
          <img 
            src="https://images.unsplash.com/photo-1608231387042-66d1773070a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Sneaker culture" 
            style={{ width: '100%', borderRadius: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', objectFit: 'cover', height: '400px' }}
          />
        </div>
        <div>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: 'var(--text-main)' }}>Our Story</h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: '1.8' }}>
            Born from a shared obsession with sneaker culture, Shoe Hub was created to bridge the gap between hype and accessibility. We started as a small community of collectors in a garage, trading rare finds and camping out for midnight releases.
          </p>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: '1.8' }}>
            Today, we source the most sought-after drops globally, ensuring authenticity and quality with every pair. Whether you're looking for everyday beaters or holy grail collabs, we've got you covered.
          </p>
        </div>
      </div>

      {/* Values Section */}
      <div style={{ background: 'white', padding: '4rem 3rem', borderRadius: '24px', boxShadow: '0 4px 20px rgba(0,0,0,0.03)', marginBottom: '5rem' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '3rem' }}>Why Choose Us</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', textAlign: 'center' }}>
          <div>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🛡️</div>
            <h3 style={{ marginBottom: '1rem' }}>100% Authentic</h3>
            <p style={{ color: 'var(--text-light)' }}>Every sneaker is rigorously inspected by our team of experts before it ever reaches your door.</p>
          </div>
          <div>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>⚡</div>
            <h3 style={{ marginBottom: '1rem' }}>Fast Shipping</h3>
            <p style={{ color: 'var(--text-light)' }}>We know you want to flex ASAP. That's why we offer expedited worldwide shipping on all orders.</p>
          </div>
          <div>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🔄</div>
            <h3 style={{ marginBottom: '1rem' }}>Easy Returns</h3>
            <p style={{ color: 'var(--text-light)' }}>Not the perfect fit? We offer a hassle-free 14-day return policy for peace of mind.</p>
          </div>
        </div>
      </div>

      {/* Team / Closing Section */}
      <div style={{ textAlign: 'center', background: 'var(--bg-card)', padding: '4rem', borderRadius: '24px', border: '1px solid var(--border)' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Join the Movement</h2>
        <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', maxWidth: '500px', margin: '0 auto 2rem', lineHeight: '1.6' }}>
          Become part of our growing community of sneakerheads. Get early access to drops, exclusive discounts, and more.
        </p>
        <button className="btn-premium" onClick={() => window.location.href = '/register'}>Create an Account</button>
      </div>

    </div>
  );
}

export default About;
