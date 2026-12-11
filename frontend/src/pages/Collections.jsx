
import { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'

const API_URL = 'http://localhost:3000/api/products'

function Collections() {
  const [products, setProducts] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function fetchProducts() {
      setLoading(true)
      setError('')

      try {
        const params = new URLSearchParams()

        if (search.trim()) {
          params.set('search', search.trim())
        }

        if (category !== 'All') {
          params.set('category', category)
        }

        if (sort) {
          params.set('sort', sort)
        }

        const response = await fetch(
          `${API_URL}?${params.toString()}`,
          { signal: controller.signal }
        )

        if (!response.ok) {
          throw new Error('Unable to load products')
        }

        const result = await response.json()

        if (!controller.signal.aborted) {
          setProducts(result.data)
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchProducts()

    return () => controller.abort()
  }, [search, category, sort])

  return (
    <main className="collections-page">

      <section className="page-banner">
        <span className="section-label">
          DISCOVER YOUR STYLE
        </span>

        <h1>Our Collections</h1>

        <p>
          Timeless pieces for every occasion.
        </p>
      </section>

      <section className="collection-section">

        <div className="collection-controls">

          <input
            type="text"
            placeholder="Search products..."
            aria-label="Search products"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            aria-label="Filter by category"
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
            aria-label="Sort products"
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
            <option value="stock_desc">
              Stock: High to Low
            </option>
          </select>

        </div>

        <p className="product-count">
          {loading
            ? 'Loading products...'
            : error
              ? 'Unable to load products'
              : `${products.length} Products Found`}
        </p>

        <div className="product-grid">

          {loading ? (
            <p>Loading collection...</p>
          ) : error ? (
            <p className="no-products">{error}</p>
          ) : products.length > 0 ? (
            products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))
          ) : (
            <p className="no-products">
              No products found.
            </p>
          )}

        </div>

      </section>

    </main>
  )
}

export default Collections
