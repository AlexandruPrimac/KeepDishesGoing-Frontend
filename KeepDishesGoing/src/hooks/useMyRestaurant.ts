import {useQuery} from "@tanstack/react-query";
import {fetchMyRestaurant} from "../services/restaurantService";
import type {RestaurantDto} from "../model/restaurant";

export function useMyRestaurant() {
    return useQuery<RestaurantDto | null>({
        queryKey: ["myRestaurant"],
        queryFn: fetchMyRestaurant,
    });
}
