import { useMutation, useQueryClient } from "@tanstack/react-query";
import {api} from "../services/api.ts";


export function useCreateDish() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ restaurantId, dishData }: { restaurantId: string; dishData: any }) =>
            createDish(restaurantId, dishData),
        onSuccess: (_, { restaurantId }) => {
            // ✅ Refresh the menu data after successful creation
            queryClient.invalidateQueries({ queryKey: ["menu", restaurantId] });
        },
    });
}

export async function createDish(restaurantId: string, dishData: any) {
    const response = await api.post(
        `/api/restaurants/${restaurantId}/menu/dish/create`,
        dishData
    );
    return response.data;
}
