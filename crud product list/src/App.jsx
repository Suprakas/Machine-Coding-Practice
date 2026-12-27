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

  const isEditing = editingId !== null;
  const isBusy = loading || submitting;

  // GET - Fetch products
  useEffect(() => {
    const controller = new AbortController();

    const fetchProducts = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(`${API_URL}?limit=5`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        if (!controller.signal.aborted) {
          setProducts(data.products);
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
  }, []);

  // Handle form inputs
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setFormError("");
  };

  // Validate form
  const validateForm = () => {
    const title = formData.title.trim();
    const price = Number(formData.price);

    if (!title) {
      setFormError("Product title is required");
      return false;
    }

    if (!formData.price.trim()) {
      setFormError("Price is required");
      return false;
    }

    if (!Number.isFinite(price) || price <= 0) {
      setFormError("Price must be a positive number");
      return false;
    }

    return true;
  };

  // Reset form
  const handleCancel = () => {
    setEditingId(null);
    setFormData(initialFormData);
    setFormError("");
  };

  // Populate form for editing
  const handleEdit = (product) => {
    setEditingId(product.id);

    setFormData({
      title: product.title,
      price: String(product.price),
    });

    setFormError("");
  };

  // POST and PUT - Add or update product
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isBusy || error) return;

    setFormError("");

    if (!validateForm()) return;

    const payload = {
      title: formData.title.trim(),
      price: Number(formData.price),
    };

    const editingProduct = products.find(
      (product) => product.id === editingId
    );

    const url = isEditing
      ? `${API_URL}/${editingId}`
      : `${API_URL}/add`;

    const method = isEditing ? "PUT" : "POST";

    setSubmitting(true);

    try {
      // Update locally created products
      if (isEditing && editingProduct?.isLocal) {
        setProducts((prev) =>
          prev.map((product) =>
            product.id === editingId
              ? { ...product, ...payload }
              : product
          )
        );

        handleCancel();
        return;
      }

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Failed to save product");
      }

      const data = await response.json();

      if (isEditing) {
        setProducts((prev) =>
          prev.map((product) =>
            product.id === editingId
              ? { ...product, ...data }
              : product
          )
        );
      } else {
        const newProduct = {
          ...data,
          id: crypto.randomUUID(),
          isLocal: true,
        };

        setProducts((prev) => [...prev, newProduct]);
      }

      handleCancel();
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  // DELETE - Remove product
  const handleDelete = async (product) => {
    if (isBusy) return;

    setSubmitting(true);
    setFormError("");

    try {
      if (!product.isLocal) {
        const response = await fetch(
          `${API_URL}/${product.id}`,
          {
            method: "DELETE",
          }
        );

        if (!response.ok) {
          throw new Error("Failed to delete product");
        }
      }

      setProducts((prev) =>
        prev.filter((item) => item.id !== product.id)
      );

      if (editingId === product.id) {
        handleCancel();
      }
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container">
      <h3>Product Management</h3>

      <h4>{isEditing ? "Edit Product" : "Add Product"}</h4>

      <form onSubmit={handleSubmit} noValidate>
        <div>
          <label>
            Product title:
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter product title"
              disabled={isBusy || !!error}
            />
          </label>
        </div>

        <div>
          <label>
            Price:
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="Enter price"
              step="0.01"
              disabled={isBusy || !!error}
            />
          </label>
        </div>

        <div>
          <button
            type="submit"
            disabled={isBusy || !!error}
          >
            {isEditing ? "Update Product" : "Add Product"}
          </button>

          {isEditing && (
            <button
              type="button"
              onClick={handleCancel}
              disabled={isBusy}
            >
              Cancel
            </button>
          )}
        </div>

        {formError && (
          <p className="error">{formError}</p>
        )}
      </form>

      {submitting && <p>Processing request...</p>}

      <h4>Product List ({products.length})</h4>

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
              <th>Title</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => {
              return (
                <tr key={product.id}>
                  <td>{product.title}</td>
                  <td>${product.price.toFixed(2)}</td>

                  <td>
                    <button
                      onClick={() => handleEdit(product)}
                      disabled={isBusy}
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(product)}
                      disabled={isBusy}
                    >
                      Delete
                    </button>
                  </td>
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