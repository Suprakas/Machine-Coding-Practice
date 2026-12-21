import { useState } from "react";
import "./App.css";

const products = [
  { id: 1, name: "Headphones", category: "Electronics", price: 1500, rating: 4.5 },
  { id: 2, name: "Keyboard", category: "Electronics", price: 1200, rating: 4.2 },
  { id: 3, name: "Mouse", category: "Electronics", price: 600, rating: 3.8 },
  { id: 4, name: "T-Shirt", category: "Clothing", price: 800, rating: 4.1 },
  { id: 5, name: "Jeans", category: "Clothing", price: 1800, rating: 4.4 },
  { id: 6, name: "Jacket", category: "Clothing", price: 3000, rating: 4.7 },
  { id: 7, name: "JavaScript Book", category: "Books", price: 900, rating: 4.8 },
  { id: 8, name: "React Book", category: "Books", price: 1100, rating: 4.6 },
  { id: 9, name: "Notebook", category: "Books", price: 200, rating: 3.5 },
  { id: 10, name: "Monitor", category: "Electronics", price: 8500, rating: 4.6 },
];

function App() {
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState("All");
  const [minRating, setMinRating] = useState("All");

  // Combine all filter conditions
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      category === "All" || product.category === category;

    const matchesPrice =
      maxPrice === "All" || product.price <= Number(maxPrice);

    const matchesRating =
      minRating === "All" || product.rating >= Number(minRating);

    return matchesCategory && matchesPrice && matchesRating;
  });

  const handleReset = () => {
    setCategory("All");
    setMaxPrice("All");
    setMinRating("All");
  };

  const isDefault =
    category === "All" &&
    maxPrice === "All" &&
    minRating === "All";

  return (
    <div className="container">
      <h3>Product Filters</h3>

      <div className="filters">
        <label>
          Category:
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Clothing">Clothing</option>
            <option value="Books">Books</option>
          </select>
        </label>

        <label>
          Maximum Price:
          <select
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          >
            <option value="All">Any Price</option>
            <option value="500">₹500</option>
            <option value="1000">₹1000</option>
            <option value="2000">₹2000</option>
            <option value="5000">₹5000</option>
          </select>
        </label>

        <label>
          Minimum Rating:
          <select
            value={minRating}
            onChange={(e) => setMinRating(e.target.value)}
          >
            <option value="All">Any Rating</option>
            <option value="3">3+ Stars</option>
            <option value="4">4+ Stars</option>
            <option value="4.5">4.5+ Stars</option>
          </select>
        </label>

        <button onClick={handleReset} disabled={isDefault}>
          Reset Filters
        </button>
      </div>

      <p>
        Showing {filteredProducts.length} of {products.length} products
      </p>

      <div className="product-list">
        {filteredProducts.length === 0 ? (
          <p>No products found</p>
        ) : (
          filteredProducts.map((product) => {
            return (
              <div key={product.id} className="product-item">
                <h4>{product.name}</h4>
                <p>Category: {product.category}</p>
                <p>Price: ₹{product.price}</p>
                <p>Rating: {product.rating} ⭐</p>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default App;