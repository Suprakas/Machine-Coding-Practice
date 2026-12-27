import { useState, useEffect, useRef, useCallback } from "react";
import "./App.css";

const API_URL = "https://dummyjson.com/products";
const DEBOUNCE_DELAY = 500;

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [totalProducts, setTotalProducts] = useState(0);

  const controllerRef = useRef(null);

  const query = search.trim();
  const isDebouncing = query !== debouncedSearch;

  // Debounce search input
  useEffect(() => {
    if (!query) {
      setDebouncedSearch("");
      return;
    }

    const timer = setTimeout(() => {
      setDebouncedSearch(query);
    }, DEBOUNCE_DELAY);

    return () => clearTimeout(timer);
  }, [query]);

  // Fetch products
  const fetchProducts = useCallback(async () => {
    controllerRef.current?.abort();

    const controller = new AbortController();
    controllerRef.current = controller;

    setLoading(true);
    setError("");

    try {
      const url = debouncedSearch
        ? `${API_URL}/search?q=${encodeURIComponent(debouncedSearch)}&limit=10`
        : `${API_URL}?limit=10`;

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
  }, [debouncedSearch]);

  // Fetch when debouncing is complete
  useEffect(() => {
    if (isDebouncing) return;

    fetchProducts();

    return () => {
      controllerRef.current?.abort();
    };
  }, [fetchProducts, isDebouncing]);

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  const handleClear = () => {
    setSearch("");
    setDebouncedSearch("");
  };

  return (
    <div className="container">
      <h3>Debounced Product Search</h3>

      <div className="input-group">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={handleSearch}
        />

        <button
          onClick={handleClear}
          disabled={search === ""}
        >
          Clear
        </button>
      </div>

      {isDebouncing ? (
        <p>Waiting for typing to stop...</p>
      ) : loading ? (
        <p>Loading products...</p>
      ) : error ? (
        <div>
          <p className="error">{error}</p>
          <button onClick={fetchProducts}>Retry</button>
        </div>
      ) : (
        <>
          <p>
            Showing {products.length} of {totalProducts} products
          </p>

          {products.length === 0 ? (
            <p>No products found</p>
          ) : (
            products.map((product) => (
              <div key={product.id} className="product-item">
                <h4>{product.title}</h4>
                <p>Category: {product.category}</p>
                <p>Price: ${product.price}</p>
              </div>
            ))
          )}
        </>
      )}
    </div>
  );
}

export default App;