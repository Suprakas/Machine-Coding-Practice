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
  { id: 11, name: "Sneakers", category: "Clothing", price: 2200, rating: 4.3 },
  { id: 12, name: "Bluetooth Speaker", category: "Electronics", price: 2500, rating: 4.4 },
  { id: 13, name: "CSS Book", category: "Books", price: 700, rating: 4.2 },
  { id: 14, name: "Hoodie", category: "Clothing", price: 1600, rating: 4.5 },
  { id: 15, name: "Webcam", category: "Electronics", price: 1900, rating: 4.1 },
];

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState("All");
  const [minRating, setMinRating] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  // Common change handler
  const handleChange = (e, setter) => {
    setter(e.target.value);
    setCurrentPage(1);
  };

  // Search and filtering
  const searchTerm = search.trim().toLowerCase();

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm);

    const matchesCategory =
      category === "All" || product.category === category;

    const matchesPrice =
      maxPrice === "All" || product.price <= Number(maxPrice);

    const matchesRating =
      minRating === "All" || product.rating >= Number(minRating);

    return (
      matchesSearch &&
      matchesCategory &&
      matchesPrice &&
      matchesRating
    );
  });

  // Sorting
  const sortedProducts = [...filteredProducts];

  if (sortBy === "nameAsc") {
    sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortBy === "nameDesc") {
    sortedProducts.sort((a, b) => b.name.localeCompare(a.name));
  } else if (sortBy === "priceAsc") {
    sortedProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === "priceDesc") {
    sortedProducts.sort((a, b) => b.price - a.price);
  }

  // Pagination
  const totalPages = Math.ceil(
    sortedProducts.length / itemsPerPage
  );

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  const paginatedProducts = sortedProducts.slice(
    startIndex,
    endIndex
  );

  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  );

  const handlePrevious = () => {
    setCurrentPage((prev) => Math.max(1, prev - 1));
  };

  const handleNext = () => {
    if (totalPages === 0) return;

    setCurrentPage((prev) => Math.min(totalPages, prev + 1));
  };

  // Displayed product range
  const startItem =
    sortedProducts.length === 0 ? 0 : startIndex + 1;

  const endItem = Math.min(endIndex, sortedProducts.length);

  // Reset all controls
  const handleReset = () => {
    setSearch("");
    setCategory("All");
    setMaxPrice("All");
    setMinRating("All");
    setSortBy("default");
    setCurrentPage(1);
  };

  const isDefault =
    search === "" &&
    category === "All" &&
    maxPrice === "All" &&
    minRating === "All" &&
    sortBy === "default" &&
    currentPage === 1;

  return (
    <div className="container">
      <h3>Product Listing</h3>

      <div className="filters">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => handleChange(e, setSearch)}
        />

        <label>
          Category:
          <select
            value={category}
            onChange={(e) => handleChange(e, setCategory)}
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
            onChange={(e) => handleChange(e, setMaxPrice)}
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
            onChange={(e) => handleChange(e, setMinRating)}
          >
            <option value="All">Any Rating</option>
            <option value="3">3+ Stars</option>
            <option value="4">4+ Stars</option>
            <option value="4.5">4.5+ Stars</option>
          </select>
        </label>

        <label>
          Sort By:
          <select
            value={sortBy}
            onChange={(e) => handleChange(e, setSortBy)}
          >
            <option value="default">Default</option>
            <option value="nameAsc">Name: A-Z</option>
            <option value="nameDesc">Name: Z-A</option>
            <option value="priceAsc">Price: Low to High</option>
            <option value="priceDesc">Price: High to Low</option>
          </select>
        </label>

        <button onClick={handleReset} disabled={isDefault}>
          Reset All
        </button>
      </div>

      <p>
        Found {sortedProducts.length} of {products.length} products
      </p>

      <div className="product-list">
        {paginatedProducts.length === 0 ? (
          <p>No products found</p>
        ) : (
          paginatedProducts.map((product) => {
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

      <p>
        Showing {startItem}-{endItem} of {sortedProducts.length} products
      </p>

      <div className="pagination">
        <button
          onClick={handlePrevious}
          disabled={currentPage <= 1}
        >
          Previous
        </button>

        {pageNumbers.map((page) => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={currentPage === page ? "active" : ""}
          >
            {page}
          </button>
        ))}

        <button
          onClick={handleNext}
          disabled={currentPage >= totalPages}
        >
          Next
        </button>
      </div>

      <p>
        Page {totalPages === 0 ? 0 : currentPage} of {totalPages}
      </p>
    </div>
  );
}

export default App;