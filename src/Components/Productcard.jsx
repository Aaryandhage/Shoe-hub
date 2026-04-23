import React from 'react';
import { Link } from 'react-router-dom';

function Productcard({ id, title, price, image }) {
  return (
    <Link to={`/product/${id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
      <div className="product-card" style={{ cursor: 'pointer' }}>
        <div className="product-img-wrapper">
          <img src={image} alt={title} />
        </div>
        <h3 className="product-title">{title}</h3>
        <div className="product-price">₹{price}</div>
        <button className="btn-premium btn-card">
          View Details
        </button>
      </div>
    </Link>
  );
}

export default Productcard;
