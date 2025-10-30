import { api } from "./api";
import type { Basket, BasketItem } from "../model/basket";

/**
 * Base path for all basket-related endpoints.
 * Automatically resolved against the API base URL from the `api` instance.
 */
const API_BASE = "/api/orders";

/**
 * Map backend structure → frontend model
 */
function mapBasketResponse(data: any): Basket {
    return {
        restaurantId: data.restaurantId ?? "",
        items: (data.items || []).map(
            (item: any): BasketItem => ({
                dishId: item.dishId ?? 0,
                name: item.name ?? "Unknown Dish",
                quantity: item.quantity ?? 0,
                price: item.price ?? 0,
            })
        ),
        totalPrice: data.totalPrice ?? 0,
    };
}

/**
 * Fetch current basket
 */
export async function getBasket(): Promise<Basket> {
    const { data } = await api.get(API_BASE);
    return mapBasketResponse(data);
}

/**
 * Add dish to basket
 */
export async function addToBasket(dishData: {
    restaurantId: string;
    dishId: number;
    dishName: string;
    price: number;
    quantity: number;
}): Promise<Basket> {
    const { data } = await api.post(`${API_BASE}/add`, dishData);
    return mapBasketResponse(data);
}

/**
 * Remove dish from basket
 */
export async function removeFromBasket(dishId: number): Promise<Basket> {
    const { data } = await api.delete(`${API_BASE}/remove/${dishId}`);
    return mapBasketResponse(data);
}

/**
 * Clear basket
 */
export async function clearBasket(): Promise<void> {
    await api.delete(`${API_BASE}/clear`);
}
