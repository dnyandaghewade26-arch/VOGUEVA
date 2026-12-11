import { useEffect, useState } from "react";

const API_URL = "http://localhost:3000/api/products";

const initialForm = {
  name: "",
  category: "Blazers",
  price: "",
  stock: "",
  image: "/images/blazer.jpg",
};

async function request(url, options) {
  const response = await fetch(url, options);
  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.details?.join(", ") ||
      result.error ||
      "Request failed"
    );
  }

  return result;
}

function ProductManagement() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  async function fetchProducts() {
    setLoading(true);

    try {
      const result = await request(API_URL);
      setProducts(result.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function resetForm() {
    setForm(initialForm);
    setEditingId(null);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setError("");
    setSaving(true);

    try {
      const result = await request(
        editingId !== null
          ? `${API_URL}/${editingId}`
          : API_URL,
        {
          method: editingId !== null ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...form,
            name: form.name.trim(),
            price: Number(form.price),
            stock: Number(form.stock),
          }),
        }
      );

      setMessage(result.message);
      resetForm();
      await fetchProducts();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  function handleEdit(product) {
    setEditingId(product.id);

    setForm({
      name: product.name,
      category: product.category,
      price: String(product.price),
      stock: String(product.stock),
      image: product.image,
    });

    setMessage("");
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this product?")) {
      return;
    }

    setMessage("");
    setError("");
    setSaving(true);

    try {
      const result = await request(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (editingId === id) {
        resetForm();
      }

      setMessage(result.message);
      await fetchProducts();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="inventory-page">
      <div className="inventory-heading">
        <p>VOGUEVA INVENTORY</p>
        <h1>Product Management</h1>
        <p>Manage your boutique collection</p>
      </div>

      <div className="inventory-panel">
        <h2>
          {editingId !== null
            ? "Update Product"
            : "Add New Product"}
        </h2>

        <form
          className="inventory-form"
          onSubmit={handleSubmit}
        >
          <label>
            Product Name
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              minLength={3}
              required
            />
          </label>

          <label>
            Category
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              <option>Blazers</option>
              <option>Dresses</option>
              <option>Tops</option>
              <option>Jackets</option>
            </select>
          </label>

          <label>
            Price (₹)
            <input
              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
              min="0.01"
              step="0.01"
              required
            />
          </label>

          <label>
            Stock Quantity
            <input
              type="number"
              name="stock"
              value={form.stock}
              onChange={handleChange}
              min="0"
              step="1"
              required
            />
          </label>

          <label>
            Product Image
            <select
              name="image"
              value={form.image}
              onChange={handleChange}
            >
              <option value="/images/blazer.jpg">
                Blazer
              </option>
              <option value="/images/dress.jpg">
                Satin Dress
              </option>
              <option value="/images/shirt.jpg">
                Shirt
              </option>
              <option value="/images/jacket.jpg">
                Jacket
              </option>
              <option value="/images/floral-dress.jpg">
                Floral Dress
              </option>
              <option value="/images/top.jpg">
                Satin Top
              </option>
            </select>
          </label>

          <div className="inventory-actions">
            <button type="submit" disabled={saving}>
              {saving
                ? "Saving..."
                : editingId !== null
                  ? "Update Product"
                  : "Add Product"}
            </button>

            {editingId !== null && (
              <button
                type="button"
                onClick={resetForm}
                disabled={saving}
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        {message && (
          <p className="inventory-success">{message}</p>
        )}

        {error && (
          <p className="inventory-error">{error}</p>
        )}
      </div>

      <div className="inventory-panel">
        <h2>Available Products ({products.length})</h2>

        {loading ? (
          <p>Loading products...</p>
        ) : products.length === 0 ? (
          <p>No products available.</p>
        ) : (
          <div className="inventory-table-wrapper">
            <table className="inventory-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Image</th>
                  <th>Product Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td>{product.id}</td>

                    <td>
                      <img
                        src={product.image}
                        alt={product.name}
                        width="60"
                      />
                    </td>

                    <td>{product.name}</td>
                    <td>{product.category}</td>

                    <td>
                      ₹{product.price.toLocaleString("en-IN")}
                    </td>

                    <td>{product.stock}</td>

                    <td>
                      <div className="inventory-actions">
                        <button
                          onClick={() => handleEdit(product)}
                          disabled={saving}
                        >
                          Edit
                        </button>

                        <button
                          className="inventory-delete"
                          onClick={() =>
                            handleDelete(product.id)
                          }
                          disabled={saving}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

export default ProductManagement;