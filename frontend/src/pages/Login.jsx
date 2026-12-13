import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../AuthContext";

function Login() {
    const { login, register } = useAuth();
    const navigate = useNavigate();

    const [isRegister, setIsRegister] = useState(false);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    function switchMode() {
        setIsRegister(!isRegister);
        setName("");
        setPassword("");
        setError("");
        setShowPassword(false);
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");

        if (isRegister && name.trim().length < 2) {
            setError("Please enter your full name.");
            return;
        }

        if (password.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        setSubmitting(true);

        try {
            const user = isRegister
                ? await register(name.trim(), email.trim(), password)
                : await login(email.trim(), password);

            navigate(
                user.role === "admin"
                    ? "/inventory"
                    : "/collections",
                { replace: true }
            );
        } catch (err) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <section className="auth-page">
            <div className="auth-layout">

                <div className="auth-visual">
                    <img
                        src="/images/about.jpg"
                        alt="VOGUEVA Fashion Boutique"
                    />

                    <div className="auth-overlay">
                        <h2>VOGUEVA</h2>
                        <p>Timeless Fashion. Effortless Elegance.</p>
                    </div>
                </div>

                <div className="auth-card">
                    <p className="auth-eyebrow">
                        THE VOGUEVA EXPERIENCE
                    </p>

                    <h1>
                        {isRegister
                            ? "Create Account"
                            : "Welcome Back"}
                    </h1>

                    <p className="auth-description">
                        {isRegister
                            ? "Discover your signature style with VOGUEVA."
                            : "Sign in to explore your fashion destination."}
                    </p>

                    <form
                        className="auth-form"
                        onSubmit={handleSubmit}
                    >
                        {isRegister && (
                            <label>
                                Full Name
                                <input
                                    type="text"
                                    placeholder="Enter your full name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    maxLength={100}
                                    required
                                />
                            </label>
                        )}

                        <label>
                            Email Address
                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                autoComplete="email"
                                required
                            />
                        </label>

                        <label>
                            Password

                            <div className="auth-password">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    autoComplete={
                                        isRegister
                                            ? "new-password"
                                            : "current-password"
                                    }
                                    minLength={8}
                                    required
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                        </label>

                        {error && (
                            <p className="auth-error" role="alert">
                                {error}
                            </p>
                        )}

                        <button
                            className="auth-submit"
                            type="submit"
                            disabled={submitting}
                        >
                            {submitting
                                ? "Please wait..."
                                : isRegister
                                    ? "Create Account"
                                    : "Sign In"}
                        </button>
                    </form>

                    <div className="auth-switch">
                        <span>
                            {isRegister
                                ? "Already have an account?"
                                : "New to VOGUEVA?"}
                        </span>

                        <button
                            type="button"
                            onClick={switchMode}
                            disabled={submitting}
                        >
                            {isRegister
                                ? "Sign In"
                                : "Create Account"}
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Login;