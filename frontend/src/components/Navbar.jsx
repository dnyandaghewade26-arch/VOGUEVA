import { NavLink } from 'react-router'

function Navbar() {
  return (
    <header className="header">

      <div className="announcement">
        TIMELESS FASHION • EFFORTLESS ELEGANCE
      </div>

      <nav className="navbar">

        <NavLink to="/" className="logo">
          VOGUEVA
        </NavLink>

        <div className="nav-links">

          <NavLink to="/" end>
            Home
          </NavLink>

          <NavLink to="/about">
            About
          </NavLink>

          <NavLink to="/collections">
            Collections
          </NavLink>

          <NavLink to="/contact">
            Contact
          </NavLink>
          <NavLink to="/inventory">Inventory</NavLink>

        </div>

      </nav>

    </header>
  )
}

export default Navbar