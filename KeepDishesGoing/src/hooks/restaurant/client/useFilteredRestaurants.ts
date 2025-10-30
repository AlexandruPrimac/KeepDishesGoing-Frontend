import { useQuery } from "@tanstack/react-query";
import { fetchFilteredRestaurants } from "../../../services/restaurantService.ts";
import type { RestaurantDto } from "../../../model/restaurant.ts";

export function useFilteredRestaurants(
    cuisine?: string,
    priceCategory?: string,
    maxPreparationMinutes?: number
) {
    return useQuery<RestaurantDto[]>({
        queryKey: ["restaurants", "filter", { cuisine, priceCategory, maxPreparationMinutes }],
        queryFn: () => fetchFilteredRestaurants(cuisine, priceCategory, maxPreparationMinutes),
        placeholderData: (prev) => prev,
    });
}
