import { Link } from 'react-router'

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-brand">
        <h2>VOGUEVA</h2>
        <p>Timeless Fashion. Effortless Elegance.</p>
        <p>
          Discover a collection designed for every occasion.
        </p>
      </div>

      <div className="footer-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/collections">Collections</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <div className="footer-bottom">
        <p>© 2026 VOGUEVA. All Rights Reserved.</p>
      </div>

    </footer>
  )
}

export default Footer