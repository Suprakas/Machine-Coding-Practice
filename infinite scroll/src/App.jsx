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
  const [retryCount, setRetryCount] = useState(0);

  const loaderRef = useRef(null);
  const isFetchingRef = useRef(false);

  const skip = (page - 1) * LIMIT;

  // Fetch and append products
  useEffect(() => {
    const controller = new AbortController();

    const fetchProducts = async () => {
      isFetchingRef.current = true;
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
          setProducts((prev) => [...prev, ...data.products]);
          setTotalProducts(data.total);
          setHasMore(skip + data.products.length < data.total);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          isFetchingRef.current = false;
          setLoading(false);
        }
      }
    };

    fetchProducts();

    return () => controller.abort();
  }, [skip, retryCount]);

  // Observe the sentinel
  useEffect(() => {
    if (loading || !hasMore || error) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (
          entries[0].isIntersecting &&
          !isFetchingRef.current
        ) {
          isFetchingRef.current = true;
          setLoading(true);
          observer.disconnect();
          setPage((prev) => prev + 1);
        }
      },
      {
        root: null,
        rootMargin: "100px",
        threshold: 0,
      }
    );

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    return () => observer.disconnect();
  }, [loading, hasMore, error]);

  // Retry the failed page
  const handleRetry = () => {
    if (isFetchingRef.current) return;

    isFetchingRef.current = true;
    setLoading(true);
    setError("");
    setRetryCount((prev) => prev + 1);
  };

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

      {error && (
        <div>
          <p className="error">{error}</p>

          <button onClick={handleRetry} disabled={loading}>
            Retry
          </button>
        </div>
      )}

      {!hasMore && !loading && !error && (
        <p>
          {products.length === 0
            ? "No products found."
            : "All products loaded."}
        </p>
      )}

      {hasMore && <div ref={loaderRef} className="loader" />}
    </div>
  );
}

export default App;