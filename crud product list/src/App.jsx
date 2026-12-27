import { useState, useEffect } from "react";
import "./App.css";

const API_URL = "https://dummyjson.com/products";

const initialFormData = {
  title: "",
  price: "",
};

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState(initialFormData);
  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  const fetchProducts = async () => {
  setLoading(true);
  setError("");

  try {
const response = await fetch(`${API_URL}?limit=5`);

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }
const data = await response.json();
    setProducts(data.products);
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};
  

useEffect(() => {
  fetchProducts();
}, []);

  return (
    <div className="container">
      <h3>Product Management</h3>
      {loading ? (
      <p>Loading products...</p>
    ) : error ? (
      <p className="error">{error}</p>
    ) : products.length === 0 ? (
      <p>No products found</p>
    ) : (
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Price</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => {
            return (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.title}</td>
                <td>${product.price}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    )}
    </div>
  );
}

export default App;