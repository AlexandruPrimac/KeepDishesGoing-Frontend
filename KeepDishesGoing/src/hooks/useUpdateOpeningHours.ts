import {useMutation} from "@tanstack/react-query";
import {api} from "../services/api.ts";

export function useUpdateOpeningHours() {
    return useMutation({
        mutationFn: async ({
                               restaurantId,
                               schedule,
                           }: {
            restaurantId: string;
            schedule: Record<string, string>;
        }) => {
            const response = await api.put(
                `/api/restaurants/${restaurantId}/opening-hours`,
                { schedule }
            );
            return response.data;
        },
    });
}