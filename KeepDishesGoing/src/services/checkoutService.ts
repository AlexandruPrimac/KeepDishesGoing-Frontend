import { api } from "./api";

export interface BasketValidationResponse {
    valid: boolean;
    message?: string;
}

export async function validateBasket(): Promise<BasketValidationResponse> {
    const { data } = await api.get("/api/orders/checkout/validate");
    return data;
}

export async function checkoutBasket(): Promise<{ message: string }> {
    const { data } = await api.post("/api/orders/checkout");
    return data;
}
