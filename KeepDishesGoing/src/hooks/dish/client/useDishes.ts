import {useQuery} from "@tanstack/react-query";
import type {Dish} from "../../../model/dish.ts";
import {fetchDishes} from "../../../services/dishService.ts";

export function useDishes(
    restaurantId: string,
    type?: string,
    tags?: string[],
    sortBy = "price",
    direction = "asc"
) {
    return useQuery<Dish[]>({
        queryKey: ["dishes", restaurantId, type, tags, sortBy, direction],
        queryFn: () => fetchDishes(restaurantId, type, tags, sortBy, direction),
        enabled: !!restaurantId,
    });
}