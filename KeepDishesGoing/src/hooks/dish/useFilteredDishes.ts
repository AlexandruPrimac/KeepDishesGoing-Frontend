import { useQuery } from "@tanstack/react-query";
import { fetchFilteredDishes } from "../../services/dishService";
import type { Dish } from "../../model/dish";

export function useFilteredDishes(
    restaurantId: string,
    type?: string,
    tags?: string[]
) {
    return useQuery<Dish[]>({
        queryKey: ["filteredDishes", restaurantId, type, tags],
        queryFn: () => fetchFilteredDishes(restaurantId, type, tags),
        enabled: !!restaurantId, // only fetch if restaurantId provided
    });
}
