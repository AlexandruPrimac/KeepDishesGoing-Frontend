import {useMutation, useQueryClient} from "@tanstack/react-query";
import {manuallyCloseRestaurant} from "../../../services/restaurantService.ts";

export function useManuallyCloseRestaurant() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (restaurantId: string) => manuallyCloseRestaurant(restaurantId),

        onSuccess: (_, restaurantId) => {
            // Optionally refresh the restaurant data after closing
            queryClient.invalidateQueries({queryKey: ["myRestaurant"]});
            queryClient.invalidateQueries({queryKey: ["restaurant", restaurantId]});
        },
    });
}
