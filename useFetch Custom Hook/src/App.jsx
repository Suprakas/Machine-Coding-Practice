import { useState } from "react";
import useFetch from "./hooks/useFetch";
import "./App.css";

const API_URL = "https://dummyjson.com/products";

function App() {
  const [category, setCategory] = useState("all");

  const url =
    category === "all"
      ? `${API_URL}?limit=10`
      : `${API_URL}/category/${category}?limit=10`;

  const { data, loading, error, refetch } = useFetch(url);

  const products = data?.products || [];

  return (
    <div className="container">
      <h3>Product List</h3>

      <div className="controls">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="all">All Products</option>
          <option value="smartphones">Smartphones</option>
          <option value="laptops">Laptops</option>
          <option value="fragrances">Fragrances</option>
          <option value="beauty">Beauty</option>
        </select>

        <button
          type="button"
          onClick={refetch}
          disabled={loading}
        >
          Refresh
        </button>
      </div>

      {loading ? (
        <p>Loading products...</p>
      ) : error ? (
        <div>
          <p className="error">{error}</p>
          <button type="button" onClick={refetch}>
            Retry
          </button>
        </div>
      ) : (
        <>
          <p>{products.length} products found</p>

          {products.length > 0 ? (
            products.map((product) => (
              <div key={product.id} className="product">
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  width={100}
                />

                <div>
                  <h4>{product.title}</h4>
                  <p>Category: {product.category}</p>
                  <p>Price: ${product.price}</p>
                  <p>Rating: {product.rating}</p>
                </div>
              </div>
            ))
          ) : (
            <p>No products found.</p>
          )}
        </>
      )}
    </div>
  );
}

export default App;