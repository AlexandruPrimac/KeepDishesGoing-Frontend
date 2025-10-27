import {api} from "./api.ts";
import type {MenuDto} from "../model/menu.ts";

/**
 * Create a menu
 */
export async function createMenu(restaurantId: string) {
    const res = await api.post(`/api/restaurants/${restaurantId}/menu/create`, {
        dishes: {}, // send empty dish map
    });
    return res.data;
}

/**
 * Fetch the menu for a given restaurant - owner
 */
export async function fetchRestaurantMenu(restaurantId: string): Promise<MenuDto> {
    const res = await api.get(`/api/restaurants/${restaurantId}/menu`);
    return res.data;
}

/**
 * Fetch the menu for a given restaurant - client
 */
export async function fetchRestaurantMenuClient(restaurantId: string): Promise<MenuDto> {
    const res = await api.get(`/api/orders/restaurants/${restaurantId}/menu`);
    return res.data;
}
