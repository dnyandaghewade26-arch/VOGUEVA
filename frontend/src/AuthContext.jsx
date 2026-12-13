import {
    createContext,
    useContext,
    useState,
    useEffect,
    useCallback,
} from "react";

import {
    api,
    getToken,
    saveToken,
    saveUser,
    clearToken,
    clearStoredUser,
} from "./api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(
        () => Boolean(getToken())
    );

    const logout = useCallback(() => {
        clearToken();
        clearStoredUser();
        setUser(null);
        setLoading(false);
    }, []);

    useEffect(() => {
        if (!getToken()) return;

        const controller = new AbortController();

        async function verifyToken() {
            try {
                const data = await api("/auth/me", {
                    signal: controller.signal,
                });

                if (controller.signal.aborted) return;

                saveUser(data.user);
                setUser(data.user);
            } catch {
                if (!controller.signal.aborted) {
                    logout();
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        verifyToken();

        return () => controller.abort();
    }, [logout]);

    async function login(email, password) {
        const data = await api("/auth/login", {
            method: "POST",
            body: { email, password },
        });

        saveToken(data.token);
        saveUser(data.user);
        setUser(data.user);
        setLoading(false);

        return data.user;
    }

    async function register(name, email, password) {
        await api("/auth/register", {
            method: "POST",
            body: { name, email, password },
        });

        return login(email, password);
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                isAuthenticated: Boolean(user),
                isAdmin: user?.role === "admin",
                login,
                register,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth must be used inside AuthProvider"
        );
    }

    return context;
}