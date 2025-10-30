import axios from "axios";
import type { Basket, BasketItem } from "../model/basket";

const API_BASE = "http://localhost:8080/api/orders";

/**
 * Map backend structure → frontend model
 */
function mapBasketResponse(data: any): Basket {
    return {
        restaurantId: data.restaurantId ?? "",
        items: (data.items || []).map((item: any): BasketItem => ({
            dishId: item.dishId ?? 0, // ✅ no .id
            name: item.name ?? "Unknown Dish",
            quantity: item.quantity ?? 0,
            price: item.price ?? 0,
        })),
        totalPrice: data.totalPrice ?? 0, // ✅ no .amount
    };
}

/**
 * Fetch current basket
 */
export async function getBasket(): Promise<Basket> {
    const res = await axios.get(API_BASE);
    return mapBasketResponse(res.data);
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
    const res = await axios.post(`${API_BASE}/add`, dishData);
    return mapBasketResponse(res.data);
}

/**
 * Remove dish from basket
 */
export async function removeFromBasket(dishId: number): Promise<Basket> {
    const res = await axios.delete(`${API_BASE}/remove/${dishId}`);
    return mapBasketResponse(res.data);
}

/**
 * Clear basket
 */
export async function clearBasket(): Promise<void> {
    await axios.delete(`${API_BASE}/clear`);
}
