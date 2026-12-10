import { Link } from 'react-router'

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">

        <span className="tagline">
          THE SIGNATURE COLLECTION
        </span>

        <h1>
          Timeless Fashion.
          <br />
          Effortless Elegance.
        </h1>

        <p>
          Discover thoughtfully curated fashion that
          celebrates your individuality, confidence
          and timeless style.
        </p>

        <Link to="/collections" className="shop-btn">
          Explore Collections
        </Link>

      </div>

    </section>
  )
}

export default Hero