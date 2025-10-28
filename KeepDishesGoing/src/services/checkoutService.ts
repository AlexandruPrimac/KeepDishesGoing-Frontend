import {api} from "./api";

export interface BasketValidationResponse {
    valid: boolean;
    message?: string;
}

export async function validateBasket(): Promise<BasketValidationResponse> {
    const {data} = await api.get("/api/orders/checkout/validate");
    return data;
}

export async function checkoutBasket(payload: {
    customerName: string;
    address: string;
    phoneNumber: string;
    email: string;
}) {
    const res = await api.post("/api/orders/checkout", payload, {
        headers: {"Content-Type": "application/json"},
    });
    return res.data;
}
