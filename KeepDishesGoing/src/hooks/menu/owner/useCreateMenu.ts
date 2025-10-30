import {useMutation, useQueryClient} from "@tanstack/react-query";
import {createMenu} from "../../../services/menuService.ts";

export function useCreateMenu() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (restaurantId: string) => createMenu(restaurantId),
        onSuccess: (_, restaurantId) => {
            // Invalidate the restaurant’s menu cache so it refetches fresh
            queryClient.invalidateQueries({queryKey: ["menu", restaurantId]});
        },
    });
}
