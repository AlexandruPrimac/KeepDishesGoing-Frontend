import {useQuery} from "@tanstack/react-query";
import {fetchRestaurantById} from "../../services/restaurantService.ts";
import type {RestaurantDto} from "../../model/restaurant.ts";

export function useRestaurantById(id: string) {
    return useQuery<RestaurantDto>({
        queryKey: ["restaurant", id],
        queryFn: () => fetchRestaurantById(id),
        enabled: !!id, // only fetch when id is provided
    });
}
