import {useMutation, useQueryClient} from "@tanstack/react-query";

import {editDish} from "../../../services/dishService.ts";
import type {DishEditDto} from "../../../model/dish.ts";

export function useEditDish() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
                         restaurantId,
                         dishId,
                         payload,
                     }: {
            restaurantId: string;
            dishId: string;
            payload: DishEditDto;
        }) => editDish(restaurantId, dishId, payload),

        onSuccess: (_, {restaurantId, dishId}) => {
            // Refresh the dish data after edit
            queryClient.invalidateQueries({queryKey: ["dish", restaurantId, dishId]});
        },
    });
}
