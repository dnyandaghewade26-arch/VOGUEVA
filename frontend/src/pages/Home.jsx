import Hero from '../components/Hero'

function Home() {
  return (
    <main className="home-page">

      <Hero />

      <section className="brand-intro">
        <span className="section-label">
          THE VOGUEVA EXPERIENCE
        </span>

        <h2>Elegance in Every Detail</h2>

        <p>
          At VOGUEVA, we believe fashion is more
          than clothing. It is an expression of
          confidence, personality and individuality.
        </p>
      </section>

      <section className="brand-features">

        <div className="feature-card">
          <h3>Premium Quality</h3>
          <p>Carefully selected fabrics and timeless designs.</p>
        </div>

        <div className="feature-card">
          <h3>Curated Collections</h3>
          <p>Elegant fashion for every occasion.</p>
        </div>

        <div className="feature-card">
          <h3>Modern Elegance</h3>
          <p>Discover styles that reflect your personality.</p>
        </div>

      </section>

    </main>
  )
}

export default Home