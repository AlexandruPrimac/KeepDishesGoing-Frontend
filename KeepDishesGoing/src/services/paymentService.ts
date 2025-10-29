import {api} from "./api.ts";

const API_BASE = "http://localhost:8080/api/payments";

export async function createPaymentSession(orderId: string) {
    const res = await api.post(`${API_BASE}/${orderId}/session`);
    return res.data; // { url: "https://checkout.stripe.com/pay/..." }
}