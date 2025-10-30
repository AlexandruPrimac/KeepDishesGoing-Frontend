import {manuallyOpenRestaurant} from "../../../services/restaurantService.ts";
import {useMutation, useQueryClient} from "@tanstack/react-query";

export function useManuallyOpenRestaurant() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (restaurantId: string) => manuallyOpenRestaurant(restaurantId),
        onSuccess: (_, restaurantId) => {
            queryClient.invalidateQueries({queryKey: ["restaurant", restaurantId]});
        },
    });
}
