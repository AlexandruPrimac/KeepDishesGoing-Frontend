import { useQuery } from "@tanstack/react-query";
import { fetchSortedDishes } from "../../services/dishService";
import type { Dish } from "../../model/dish";

export function useSortedDishes(
    restaurantId: string,
    sortBy: string = "price",
    direction: string = "asc"
) {
    return useQuery<Dish[]>({
        queryKey: ["sortedDishes", restaurantId, sortBy, direction],
        queryFn: () => fetchSortedDishes(restaurantId, sortBy, direction),
    });
}
