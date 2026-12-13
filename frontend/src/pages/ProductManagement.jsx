import { useEffect, useState, useCallback } from "react";
import { api } from "../api";
import { useAuth } from "../AuthContext";

const initialForm = {
    name: "",
    category: "Blazers",
    price: "",
    stock: "",
    image: "/images/blazer.jpg",
};

function ProductManagement() {
    const { user, isAdmin, logout } = useAuth();

    const [products, setProducts] = useState([]);
    const [form, setForm] = useState(initialForm);
    const [editingId, setEditingId] = useState(null);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const fetchProducts = useCallback(async (signal) => {
        setLoading(true);

        try {
            const result = await api("/products", { signal });

            if (!signal?.aborted) {
                setProducts(result.data);
            }
        } catch (err) {
            if (signal?.aborted) return;

            if (err.status === 401) {
                logout();
                return;
            }

            setError(err.message);
        } finally {
            if (!signal?.aborted) {
                setLoading(false);
            }
        }
    }, [logout]);

    useEffect(() => {
        const controller = new AbortController();

        fetchProducts(controller.signal);

        return () => controller.abort();
    }, [fetchProducts]);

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

        if (!isAdmin) return;

        setMessage("");
        setError("");
        setSaving(true);

        try {
            const result = await api(
                editingId !== null
                    ? `/products/${editingId}`
                    : "/products",
                {
                    method: editingId !== null ? "PUT" : "POST",
                    body: {
                        ...form,
                        name: form.name.trim(),
                        price: Number(form.price),
                        stock: Number(form.stock),
                    },
                }
            );

            setMessage(result.message);
            resetForm();
            await fetchProducts();
        } catch (err) {
            if (err.status === 401) {
                logout();
                return;
            }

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
        if (!isAdmin) return;

        if (!window.confirm("Delete this product?")) return;

        setMessage("");
        setError("");
        setSaving(true);

        try {
            const result = await api(`/products/${id}`, {
                method: "DELETE",
            });

            if (editingId === id) {
                resetForm();
            }

            setMessage(result.message);
            await fetchProducts();
        } catch (err) {
            if (err.status === 401) {
                logout();
                return;
            }

            setError(err.message);
        } finally {
            setSaving(false);
        }
    }

    const totalStock = products.reduce(
        (total, product) => total + product.stock,
        0
    );

    const inventoryValue = products.reduce(
        (total, product) =>
            total + product.price * product.stock,
        0
    );

    return (
        <section className="inventory-page">
            <div className="inventory-heading">
                <p>VOGUEVA ADMIN DASHBOARD</p>
                <h1>Product Management</h1>
                <p>Welcome, {user?.name}</p>
            </div>

            <div className="dashboard-stats">
                <div className="dashboard-stat">
                    <p>Total Products</p>
                    <h2>{products.length}</h2>
                </div>

                <div className="dashboard-stat">
                    <p>Total Stock</p>
                    <h2>{totalStock}</h2>
                </div>

                <div className="dashboard-stat">
                    <p>Inventory Value</p>
                    <h2>
                        ₹{inventoryValue.toLocaleString("en-IN")}
                    </h2>
                </div>
            </div>

            {isAdmin && (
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
                                maxLength={150}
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
                                max="99999999.99"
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
                                max="2147483647"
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
                            <button
                                type="submit"
                                disabled={saving}
                            >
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
                </div>
            )}

            {message && (
                <p className="inventory-success" role="status">
                    {message}
                </p>
            )}

            {error && (
                <p className="inventory-error" role="alert">
                    {error}
                </p>
            )}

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
                                    {isAdmin && <th>Actions</th>}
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

                                        {isAdmin && (
                                            <td>
                                                <div className="inventory-actions">
                                                    <button
                                                        onClick={() =>
                                                            handleEdit(product)
                                                        }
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
                                        )}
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