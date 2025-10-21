import {api} from "../services/api.ts";


export async function createMenu(restaurantId: string) {
    const response = await api.post(`/api/restaurants/${restaurantId}/menu/create`, {
        dishes: {}, // send empty dish map
    });
    return response.data;
}
