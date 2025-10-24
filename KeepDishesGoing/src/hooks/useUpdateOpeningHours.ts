import {useMutation} from "@tanstack/react-query";
import {updateRestaurantOpeningHours} from "../services/restaurantService";

export function useUpdateOpeningHours() {
    return useMutation({
        mutationFn: ({
                         restaurantId,
                         schedule,
                     }: {
            restaurantId: string;
            schedule: Record<string, string>;
        }) => updateRestaurantOpeningHours(restaurantId, schedule),
    });
}
