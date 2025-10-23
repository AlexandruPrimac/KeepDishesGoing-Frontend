import {useMutation} from "@tanstack/react-query";
import {api} from "../services/api.ts";

export function useManuallyOpenRestaurant() {
    return useMutation({
        mutationFn: async (restaurantId: string) => {
            const response = await api.patch(
                `/api/restaurants/${restaurantId}/open`
            );
            return response.data;
        },
    });
}