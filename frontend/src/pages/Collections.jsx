import { useState } from 'react'
import ProductCard from '../components/ProductCard'

const products = [
  {
    id: 1,
    name: 'Classic Beige Blazer',
    category: 'Blazers',
    price: 2499,
    stock: 12,
    image: '/images/blazer.jpg'
  },
  {
    id: 2,
    name: 'Midnight Satin Dress',
    category: 'Dresses',
    price: 2999,
    stock: 0,
    image: '/images/dress.jpg'
  },
  {
    id: 3,
    name: 'Ivory Elegant Shirt',
    category: 'Tops',
    price: 1499,
    stock: 15,
    image: '/images/shirt.jpg'
  },
  {
    id: 4,
    name: 'Classic Brown Jacket',
    category: 'Jackets',
    price: 3499,
    stock: 8,
    image: '/images/jacket.jpg'
  },
  {
    id: 5,
    name: 'Timeless Floral Dress',
    category: 'Dresses',
    price: 2299,
    stock: 10,
    image: '/images/floral-dress.jpg'
  },
  {
    id: 6,
    name: 'Elegant Satin Top',
    category: 'Tops',
    price: 1299,
    stock: 6,
    image: '/images/top.jpg'
  }
]

function Collections() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchesCategory =
      category === 'All' || product.category === category

    return matchesSearch && matchesCategory
  })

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

        </div>

        <p className="product-count">
          {filteredProducts.length} Products Found
        </p>

        <div className="product-grid">

          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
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