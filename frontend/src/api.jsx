const API_URL =
    import.meta.env.VITE_API_URL || "http://localhost:3000/api";

const TOKEN_KEY = "vogueva_token";
const USER_KEY = "vogueva_user";

export const getToken = () =>
    localStorage.getItem(TOKEN_KEY);

export const saveToken = (token) =>
    localStorage.setItem(TOKEN_KEY, token);

export const clearToken = () =>
    localStorage.removeItem(TOKEN_KEY);

export const saveUser = (user) =>
    localStorage.setItem(USER_KEY, JSON.stringify(user));

export const clearStoredUser = () =>
    localStorage.removeItem(USER_KEY);

export function getStoredUser() {
    if (!getToken()) return null;

    try {
        return JSON.parse(localStorage.getItem(USER_KEY));
    } catch {
        return null;
    }
}

export async function api(
    path,
    { method = "GET", body, signal } = {}
) {
    const token = getToken();

    const headers = {
        "Content-Type": "application/json",
    };

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${API_URL}${path}`, {
        method,
        headers,
        signal,
        body: body === undefined
            ? undefined
            : JSON.stringify(body),
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
        const error = new Error(
            data?.details?.join(", ") ||
            data?.error ||
            data?.message ||
            `Request failed (${response.status})`
        );

        error.status = response.status;
        throw error;
    }

    return data;
}