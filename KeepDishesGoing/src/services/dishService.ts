import {api} from "./api";
import {type Dish, type DishDto, type DishEditDto, mapDishDto} from "../model/dish";

/**
 * Create a dish
 */
export async function createDish(restaurantId: string, dishData: Dish) {
    const response = await api.post(
        `/api/restaurants/${restaurantId}/menu/dish/create`,
        dishData
    );
    return response.data;
}

/**
 * Getting a dish by id
 */
export async function fetchDish(restaurantId: string, dishId: string): Promise<DishDto> {
    const res = await api.get(`/api/restaurants/${restaurantId}/menu/dishes/${dishId}`);
    return res.data;
}

/**
 * Change the state of a dish (publish, unpublish, or mark as out of stock).
 */
export async function updateDishState(
    restaurantId: string,
    dishId: string,
    action: "publish" | "unpublish" | "outOfStock"
): Promise<void> {
    await api.patch(`/api/restaurants/${restaurantId}/menu/dishes/${dishId}/${action}`);
}

/**
 * Edit dish details for a specific restaurant.
 */
export async function editDish(
    restaurantId: string,
    dishId: string,
    payload: DishEditDto
) {
    const res = await api.patch(`/api/restaurants/${restaurantId}/menu/dishes/${dishId}/edit`, payload);
    return res.data;
}


/**
 * Filter Dishes
 */
export async function fetchFilteredDishes(
    restaurantId: string,
    type?: string,
    tags?: string[]
): Promise<Dish[]> {
    const params: Record<string, string | string[]> = {};
    if (type) params.type = type;
    if (tags && tags.length > 0) params.tags = tags;

    const response = await api.get(`/api/restaurants/restaurant/${restaurantId}/dishes/filter`, { params });
    return response.data;
}

/**
 * Sort Dishes by price (asc. or desc.)
 */
export async function fetchSortedDishes(
    restaurantId: string,
    sortBy = "price",
    direction = "asc"
) {
    const params = { sortBy, direction };
    const { data } = await api.get<DishDto[]>(`/api/restaurants/restaurant/${restaurantId}/dishes/sort`, { params });
    return data.map(mapDishDto); // ✅ converts to Dish[]
}