import {useMutation} from "@tanstack/react-query";
import {createRestaurant} from "../services/restaurantService";
import type {RestaurantCreateDto} from "../model/restaurant.ts";


export function useCreateRestaurant() {
    return useMutation({
        mutationFn: (payload: RestaurantCreateDto) => createRestaurant(payload),
    });
}
