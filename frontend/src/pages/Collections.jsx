import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import { api } from "../api";
import { useAuth } from "../AuthContext";

function Collections() {
    const { logout } = useAuth();

    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [sort, setSort] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        async function fetchProducts() {
            setLoading(true);
            setError("");

            try {
                const params = new URLSearchParams();

                if (search.trim()) {
                    params.set("search", search.trim());
                }

                if (category !== "All") {
                    params.set("category", category);
                }

                if (sort) {
                    params.set("sort", sort);
                }

                const result = await api(
                    `/products?${params.toString()}`,
                    { signal: controller.signal }
                );

                setProducts(result.data);
            } catch (err) {
                if (controller.signal.aborted) return;

                if (err.status === 401) {
                    logout();
                    return;
                }

                setError(err.message);
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchProducts();

        return () => controller.abort();
    }, [search, category, sort, logout]);

    return (
        <section className="collections-page">
            <div className="collections-heading">
                <p>CURATED WITH ELEGANCE</p>
                <h1>Our Collections</h1>
                <p>
                    Discover timeless pieces for every occasion.
                </p>
            </div>

            <div className="collection-filters">
                <input
                    type="search"
                    placeholder="Search products..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <option value="All">All Categories</option>
                    <option value="Blazers">Blazers</option>
                    <option value="Dresses">Dresses</option>
                    <option value="Tops">Tops</option>
                    <option value="Jackets">Jackets</option>
                </select>

                <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                >
                    <option value="">Default Sorting</option>
                    <option value="price_asc">
                        Price: Low to High
                    </option>
                    <option value="price_desc">
                        Price: High to Low
                    </option>
                    <option value="name_asc">
                        Name: A to Z
                    </option>
                </select>
            </div>

            {loading ? (
                <p className="auth-loading">
                    Loading collections...
                </p>
            ) : error ? (
                <p className="inventory-error">{error}</p>
            ) : (
                <>
                    <p className="collection-count">
                        {products.length} Products Found
                    </p>

                    {products.length === 0 ? (
                        <p>No products found.</p>
                    ) : (
                        <div className="product-grid">
                            {products.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                />
                            ))}
                        </div>
                    )}
                </>
            )}
        </section>
    );
}

export default Collections;