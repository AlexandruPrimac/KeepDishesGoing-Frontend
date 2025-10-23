import { useQuery } from "@tanstack/react-query";
import { api } from "../services/api.ts";

export type DishDto = {
    id: { id: number };
    name: string;
    type: string;
    tags: string;
    description: string;
    price: number;
    pictureUrl: string;
    state: string;
};

export function useDish(restaurantId: string, dishId: string) {
    return useQuery<DishDto>({
        queryKey: ["dish", restaurantId, dishId],
        queryFn: async () => {
            const response = await api.get(
                `/api/restaurants/${restaurantId}/menu/dishes/${dishId}`
            );
            return response.data;
        },
        enabled: !!restaurantId && !!dishId, // only fetch when both are present
    });
}
