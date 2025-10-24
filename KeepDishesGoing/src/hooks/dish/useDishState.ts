import {useMutation, useQueryClient} from "@tanstack/react-query";
import {updateDishState} from "../../services/dishService.ts";

export function useDishState() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
                         restaurantId,
                         dishId,
                         action,
                     }: {
            restaurantId: string;
            dishId: string;
            action: "publish" | "unpublish" | "outOfStock";
        }) => updateDishState(restaurantId, dishId, action),

        onSuccess: (_, variables) => {
            // ✅ Re-fetch this dish’s data
            queryClient.invalidateQueries({
                queryKey: ["dish", variables.restaurantId, variables.dishId],
            });
        },
    });
}
