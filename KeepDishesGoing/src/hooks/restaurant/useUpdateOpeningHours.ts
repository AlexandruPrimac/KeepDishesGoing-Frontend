import {useMutation} from "@tanstack/react-query";
import {updateRestaurantOpeningHours} from "../../services/restaurantService.ts";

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
