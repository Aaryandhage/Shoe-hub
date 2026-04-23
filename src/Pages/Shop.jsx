import { useLocation } from "react-router-dom";
import Productcard from "../Components/Productcard";
import productsData from "../data/products.json";

function Shop() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const category = queryParams.get("category") || "all";

  let filteredProducts = productsData;
  let pageTitle = "All Sneakers";

  if (category === "men") {
    filteredProducts = productsData.filter(p => p.id % 2 !== 0); // Odd IDs
    pageTitle = "Men's Collection";
  } else if (category === "women") {
    filteredProducts = productsData.filter(p => p.id % 2 === 0); // Even IDs
    pageTitle = "Women's Collection";
  } else if (category === "drops") {
    filteredProducts = productsData.filter(p => p.price >= 4500); // Higher price as "exclusive drops"
    pageTitle = "Exclusive Drops";
  }

  return (
    <div style={{ paddingTop: '4rem', paddingBottom: '6rem', minHeight: '60vh' }}>
      <div className="featured-section">
        <h2 className="section-title">{pageTitle}</h2>
        <div className="product-grid">
          {filteredProducts.map(product => (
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
    </div>
  );
}

export default Shop;
