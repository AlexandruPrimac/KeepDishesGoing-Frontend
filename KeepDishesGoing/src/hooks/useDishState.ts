import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../services/api.ts";

export function useDishState() {
    const queryClient = useQueryClient();

    const patchDishState = async (
        restaurantId: string,
        dishId: string,
        action: "publish" | "unpublish" | "outOfStock"
    ) => {
        await api.patch(
            `/api/restaurants/${restaurantId}/menu/dishes/${dishId}/${action}`
        );
    };

    return useMutation({
        mutationFn: ({
                         restaurantId,
                         dishId,
                         action,
                     }: {
            restaurantId: string;
            dishId: string;
            action: "publish" | "unpublish" | "outOfStock";
        }) => patchDishState(restaurantId, dishId, action),
        onSuccess: (_, variables) => {
            // ✅ Refresh dish data after state change
            queryClient.invalidateQueries({
                queryKey: ["dish", variables.restaurantId, variables.dishId],
            });
        },
    });
}
