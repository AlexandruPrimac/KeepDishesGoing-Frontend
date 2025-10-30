import {useQuery} from "@tanstack/react-query";
import {fetchMyRestaurant} from "../../../services/restaurantService.ts";
import type {RestaurantDto} from "../../../model/restaurant.ts";

export function useMyRestaurant() {
    return useQuery<RestaurantDto | null>({
        queryKey: ["myRestaurant"],
        queryFn: fetchMyRestaurant,
    });
}
