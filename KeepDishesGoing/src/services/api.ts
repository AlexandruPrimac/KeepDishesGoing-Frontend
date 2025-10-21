import axios from "axios";
import {keycloak} from "../context/SecurityContextProvider.tsx";

export const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:8080",
    headers: {
        "Content-Type": "application/json",
    },
});

// optional: attach Keycloak token automatically
api.interceptors.request.use(async (config) => {
    try {
        // Update token if expired
        await keycloak.updateToken(30); // Refresh if expiring in 30s

        if (keycloak.token) {
            config.headers.Authorization = `Bearer ${keycloak.token}`;
        }
    } catch (err) {
        console.warn("⚠️ Token refresh failed:", err);
        // Optionally redirect to login
    }
    return config;
});
