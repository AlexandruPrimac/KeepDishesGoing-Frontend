import {useQuery} from "@tanstack/react-query";
import {fetchAllRestaurants} from "../services/restaurantService";
import type {RestaurantDto} from "../model/restaurant";

export function useAllRestaurants() {
    return useQuery<RestaurantDto[]>({
        queryKey: ["restaurants"],
        queryFn: fetchAllRestaurants,
    });
}