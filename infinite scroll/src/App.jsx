import { useState, useEffect, useRef } from "react";
import "./App.css";

const API_URL = "https://dummyjson.com/products";
const LIMIT = 10;

function App() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [hasMore, setHasMore] = useState(true);
  const [totalProducts, setTotalProducts] = useState(0);

  const loaderRef = useRef(null);
  const isFetchingRef = useRef(false);

  const skip = (page - 1) * LIMIT;

  // Fetch products
  useEffect(() => {
    const controller = new AbortController();

    const fetchProducts = async () => {
      setLoading(true);
      setError("");

      try {
        const url = `${API_URL}?limit=${LIMIT}&skip=${skip}`;

        const response = await fetch(url, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        if (!controller.signal.aborted) {
          setProducts(data.products);
          setTotalProducts(data.total);
          setHasMore(skip + data.products.length < data.total);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchProducts();

    return () => controller.abort();
  }, [skip]);

  return (
    <div className="container">
      <h3>Infinite Scroll</h3>

      <p>
        Showing {products.length} of {totalProducts} products
      </p>

      <div className="product-list">
        {products.map((product) => (
          <div className="product-item" key={product.id}>
            <img
              src={product.thumbnail}
              alt={product.title}
              width="100"
            />

            <div>
              <h4>{product.title}</h4>
              <p>Category: {product.category}</p>
              <p>Price: ${product.price}</p>
            </div>
          </div>
        ))}
      </div>

      {loading && <p>Loading products...</p>}

      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default App;