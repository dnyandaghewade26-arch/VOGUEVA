import { NavLink, Link, useNavigate } from "react-router";
import { useAuth } from "../AuthContext";

function Navbar() {
    const { user, isAuthenticated, isAdmin, loading, logout } = useAuth();
    const navigate = useNavigate();

    function handleLogout() {
        logout();
        navigate("/login", { replace: true });
    }

    return (
        <header>
            <div className="announcement-bar">
                Timeless Fashion. Effortless Elegance.
            </div>

            <nav className="navbar">
                <Link to="/" className="logo">
                    VOGUEVA
                </Link>

                <div className="nav-links">
                    <NavLink to="/" end>Home</NavLink>

                    <NavLink to="/collections">
                        Collections
                    </NavLink>

                    <NavLink to="/about">About</NavLink>

                    <NavLink to="/contact">Contact</NavLink>

                    {isAdmin && (
                        <NavLink to="/inventory">
                            Inventory
                        </NavLink>
                    )}

                    {!loading && (
                        isAuthenticated ? (
                            <div className="nav-account">
                                <span className="nav-user">
                                    {user?.name}
                                </span>

                                <span className="nav-role">
                                    {isAdmin ? "Admin" : "Customer"}
                                </span>

                                <button
                                    className="nav-logout"
                                    onClick={handleLogout}
                                >
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <NavLink
                                to="/login"
                                className="nav-login"
                            >
                                Login
                            </NavLink>
                        )
                    )}
                </div>
            </nav>
        </header>
    );
}

export default Navbar;