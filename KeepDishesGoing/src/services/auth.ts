import axios from 'axios'
import {api} from "./dataService.ts";

export function addAccessTokenToAuthHeader(token?: string) {
    if (token) {
        api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
        console.log("✅ Token added to axios:", token.substring(0, 20) + "..."); // debug
    } else {
        console.warn("⚠️ Tried to set token, but token was undefined");
    }
}

export function removeAccessTokenFromAuthHeader() {
    delete axios.defaults.headers.common['Authorization']
}
