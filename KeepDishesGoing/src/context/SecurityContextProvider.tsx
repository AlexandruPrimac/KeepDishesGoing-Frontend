import {type PropsWithChildren, useEffect, useRef, useState} from "react";
import SecurityContext from "./SecurityContext";
import Keycloak from "keycloak-js";
import {isExpired} from "react-jwt";
import type {User} from "../model/user";

// Create Keycloak instance from environment
const keycloakConfig = {
    url: import.meta.env.VITE_KC_URL,
    realm: import.meta.env.VITE_KC_REALM,
    clientId: import.meta.env.VITE_KC_CLIENT_ID,
};

export const keycloak: Keycloak = new Keycloak(keycloakConfig);

export default function SecurityContextProvider({children}: PropsWithChildren) {
    const [loggedInUser, setLoggedInUser] = useState<User | undefined>(undefined);
    const [isInitialised, setIsInitialised] = useState(false);
    const didInit = useRef(false);

    useEffect(() => {
        if (didInit.current) return;
        didInit.current = true;

        // Initialize Keycloak session
        keycloak.init({onLoad: "check-sso"});

        keycloak.onReady = () => setIsInitialised(true);

        keycloak.onAuthSuccess = updateUserFromToken;
        keycloak.onAuthLogout = () => setLoggedInUser(undefined);
        keycloak.onAuthError = () => setLoggedInUser(undefined);

        keycloak.onTokenExpired = async () => {
            try {
                await keycloak.updateToken(-1);
                updateUserFromToken();
            } catch (err) {
                console.warn("⚠️ Failed to refresh token:", err);
            }
        };
    }, []);

    // --- Keycloak Helpers ---
    function login() {
        keycloak.login();
    }

    function isAuthenticated() {
        return keycloak.token ? !isExpired(keycloak.token) : false;
    }

    function updateUserFromToken() {
        if (!keycloak.idTokenParsed || !keycloak.tokenParsed) return;

        const name = keycloak.idTokenParsed.given_name || keycloak.idTokenParsed.preferred_username;
        const roles = keycloak.tokenParsed.realm_access?.roles ?? [];

        setLoggedInUser({name, roles});
    }

    return (
        <SecurityContext.Provider
            value={{
                isInitialised,
                isAuthenticated,
                loggedInUser,
                login,
            }}
        >
            {children}
        </SecurityContext.Provider>
    );
}
