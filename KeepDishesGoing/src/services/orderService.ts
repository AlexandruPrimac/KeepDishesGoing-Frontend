import {api} from "./api.ts";

const API_URL = "http://localhost:8080/api/orders";

export async function getOrderById(orderId: string) {
    const response = await api.get(`${API_URL}/${orderId}`);
    return response.data;
}

export async function getAllOrders() {
    const response = await api.get(`${API_URL}/all`);
    return response.data;
}