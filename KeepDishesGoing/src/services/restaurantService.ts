import {api} from "./api";
import type {RestaurantCreateDto, RestaurantDto} from "../model/restaurant.ts";

/**
 * Create a restaurant
 */
export async function createRestaurant(payload: RestaurantCreateDto) {
    const res = await api.post("/api/restaurants/create", payload);
    return res.data;
}

/**
 * Get every restaurant
 */
export async function fetchAllRestaurants() {
    const response = await api.get("/api/restaurants/all");
    return response.data;
}

/**
 * Manually close a restaurant.
 */
export async function manuallyCloseRestaurant(restaurantId: string) {
    const res = await api.patch(`/api/restaurants/${restaurantId}/close`);
    return res.data;
}

/**
 * Manually open a restaurant.
 */
export async function manuallyOpenRestaurant(restaurantId: string) {
    const res = await api.patch(`/api/restaurants/${restaurantId}/open`);
    return res.data;
}

/**
 * Fetch the current owner's restaurant.
 * Returns null if the user has no restaurant yet (404).
 */
export async function fetchMyRestaurant(): Promise<RestaurantDto | null> {
    try {
        const res = await api.get("/api/restaurants/my");
        return res.data;
    } catch (err: any) {
        if (err.response?.status === 404) return null;
        throw err;
    }
}

/**
 * Fetch a restaurant by its ID.
 */
export async function fetchRestaurantById(id: string): Promise<RestaurantDto> {
    const res = await api.get(`/api/orders/restaurants/${id}`);
    return res.data;
}

/**
 * Update the opening hours (schedule) of a restaurant.
 */
export async function updateRestaurantOpeningHours(
    restaurantId: string,
    schedule: Record<string, string>
) {
    const res = await api.put(`/api/restaurants/${restaurantId}/opening-hours`, {schedule});
    return res.data;
}

/**
 * Fetch filtered restaurants (calls backend `/filter`)
 */
/**
 * Fetch filtered restaurants (calls backend `/filter`)
 */
export async function fetchFilteredRestaurants(
    cuisine?: string,
    priceCategory?: string,
    maxPreparationMinutes?: number
): Promise<RestaurantDto[]> {
    const params = new URLSearchParams();

    if (cuisine && cuisine !== "All Cuisines") params.append("cuisine", cuisine);
    if (priceCategory && priceCategory !== "All Prices") params.append("priceCategory", priceCategory);
    if (maxPreparationMinutes) params.append("maxPreparationMinutes", String(maxPreparationMinutes));

    const queryString = params.toString();
    const url = queryString
        ? `/api/orders/restaurants/filter?${queryString}`
        : `/api/orders/restaurants/filter`;

    const res = await api.get<RestaurantDto[]>(url);
    return res.data;
}



