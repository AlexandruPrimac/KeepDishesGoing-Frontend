import {useQuery} from "@tanstack/react-query";
import {fetchAllRestaurants} from "../../services/restaurantService.ts";
import type {RestaurantDto} from "../../model/restaurant.ts";

export function useAllRestaurants() {
    return useQuery<RestaurantDto[]>({
        queryKey: ["restaurants"],
        queryFn: fetchAllRestaurants,
    });
}