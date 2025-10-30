import {useQuery} from "@tanstack/react-query";
import {fetchDish} from "../../../services/dishService.ts";
import type {DishDto} from "../../../model/dish.ts";

export function useDish(restaurantId: string, dishId: string) {
    return useQuery<DishDto>({
        queryKey: ["dish", restaurantId, dishId],
        queryFn: () => fetchDish(restaurantId, dishId),
        enabled: !!restaurantId && !!dishId, // only fetch when both exist
    });
}