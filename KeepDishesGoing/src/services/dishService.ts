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
 * Fetch dishes with filtering and sorting combined
 */
export async function fetchDishes(
    restaurantId: string,
    type?: string,
    tags?: string[],
    sortBy = "price",
    direction = "asc"
): Promise<Dish[]> {
    const params: Record<string, string | string[]> = {
        sortBy,
        direction,
    };

    if (type) params.type = type;
    if (tags && tags.length > 0) params.tags = tags;

    const response = await api.get(
        `/api/orders/restaurants/restaurant/${restaurantId}/dishes`,
        { params }
    );

    // ✅ Flatten dishId → id and normalize structure
    return (response.data || []).map(mapDishDto);
}