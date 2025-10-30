import {useMutation, useQueryClient} from "@tanstack/react-query";
import {createDish} from "../../../services/dishService.ts";

export function useCreateDish() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({restaurantId, dishData}: { restaurantId: string; dishData: any }) =>
            createDish(restaurantId, dishData),
        onSuccess: (_, {restaurantId}) => {
            // Refresh the menu data after a successful creation
            queryClient.invalidateQueries({queryKey: ["menu", restaurantId]});
        },
    });
}
