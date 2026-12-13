import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
} from "react-router";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
import Collections from "./pages/Collections";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ProductManagement from "./pages/ProductManagement";
import Login from "./pages/Login";

import { useAuth } from "./AuthContext";
import "./App.css";

function ProtectedRoute({ children, adminOnly = false }) {
    const { loading, isAuthenticated, isAdmin } = useAuth();

    if (loading) {
        return <p className="auth-loading">Verifying session...</p>;
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (adminOnly && !isAdmin) {
        return <Navigate to="/collections" replace />;
    }

    return children;
}

function LoginRoute() {
    const { loading, isAuthenticated, isAdmin } = useAuth();

    if (loading) {
        return <p className="auth-loading">Verifying session...</p>;
    }

    if (isAuthenticated) {
        return (
            <Navigate
                to={isAdmin ? "/inventory" : "/collections"}
                replace
            />
        );
    }

    return <Login />;
}

function App() {
    return (
        <BrowserRouter>
            <ScrollToTop />
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />

                <Route path="/about" element={<About />} />

                <Route path="/contact" element={<Contact />} />

                <Route path="/login" element={<LoginRoute />} />

                <Route
                    path="/collections"
                    element={
                        <ProtectedRoute>
                            <Collections />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/inventory"
                    element={
                        <ProtectedRoute adminOnly>
                            <ProductManagement />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="*"
                    element={<Navigate to="/" replace />}
                />
            </Routes>

            <Footer />
        </BrowserRouter>
    );
}

export default App;