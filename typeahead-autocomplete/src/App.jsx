import { useState, useEffect, useRef, useCallback } from "react";
import "./App.css";

const API_URL = "https://dummyjson.com/products/search";
const DEBOUNCE_DELAY = 500;

function App() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const containerRef = useRef(null);

  const query = search.trim();
  const isDebouncing = query !== debouncedSearch;

  // Close dropdown
  const handleClose = useCallback(() => {
    setIsOpen(false);
    setActiveIndex(-1);
    setSuggestions([]);
    setError("");
    setLoading(false);
    setDebouncedSearch("");
  }, []);

  // Handle search input
  const handleChange = (e) => {
    const value = e.target.value;
    const nextQuery = value.trim();

    setSearch(value);
    setSelectedProduct(null);

    if (!nextQuery) {
      handleClose();
      return;
    }

    setIsOpen(true);

    if (nextQuery !== query || !isOpen) {
      setActiveIndex(-1);
      setSuggestions([]);
      setError("");
    }
  };

  // Debounce search
  useEffect(() => {
    if (!query || !isOpen) return;

    const timer = setTimeout(() => {
      setDebouncedSearch(query);
    }, DEBOUNCE_DELAY);

    return () => clearTimeout(timer);
  }, [query, isOpen]);

  // Fetch suggestions
  useEffect(() => {
    if (!isOpen || !debouncedSearch || isDebouncing) {
      return;
    }

    const controller = new AbortController();

    const fetchSuggestions = async () => {
      setLoading(true);
      setError("");

      try {
        const url = `${API_URL}?q=${encodeURIComponent(debouncedSearch)}&limit=5`;

        const response = await fetch(url, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to fetch suggestions");
        }

        const data = await response.json();

        if (!controller.signal.aborted) {
          setSuggestions(data.products);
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

    fetchSuggestions();

    return () => controller.abort();
  }, [debouncedSearch, isOpen, isDebouncing]);

  // Select and display product
  const handleSelect = (product) => {
    setSearch(product.title);
    setSelectedProduct(product);
    handleClose();
  };

  // Keyboard navigation
  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      handleClose();
      return;
    }

    if (
      !isOpen ||
      isDebouncing ||
      loading ||
      error ||
      suggestions.length === 0
    ) {
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();

      setActiveIndex((prev) =>
        Math.min(prev + 1, suggestions.length - 1)
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();

      setActiveIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();

      if (
        activeIndex >= 0 &&
        activeIndex < suggestions.length
      ) {
        handleSelect(suggestions[activeIndex]);
      }
    }
  };

  // Click outside
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target)
      ) {
        handleClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, handleClose]);

  return (
    <div className="container">
      <h3>Product Autocomplete</h3>

      <div className="autocomplete" ref={containerRef}>
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          autoComplete="off"
        />

        {isOpen && (
          <div className="dropdown">
            {isDebouncing ? (
              <p>Waiting for typing to stop...</p>
            ) : loading ? (
              <p>Loading suggestions...</p>
            ) : error ? (
              <p className="error">{error}</p>
            ) : suggestions.length === 0 ? (
              <p>No suggestions found</p>
            ) : (
              suggestions.map((product, index) => (
                <button
                  type="button"
                  key={product.id}
                  className={`suggestion ${
                    activeIndex === index ? "active" : ""
                  }`}
                  onClick={() => handleSelect(product)}
                >
                  {product.title}
                </button>
              ))
            )}
          </div>
        )}
      </div>

      {/* Selected product details */}
      {selectedProduct && (
        <div className="product">
          <h3>{selectedProduct.title}</h3>

          <img
            src={selectedProduct.thumbnail}
            alt={selectedProduct.title}
            width="120"
          />

          <p>Price: ${selectedProduct.price}</p>
          <p>Category: {selectedProduct.category}</p>
          <p>Rating: {selectedProduct.rating}</p>
        </div>
      )}
    </div>
  );
}

export default App;