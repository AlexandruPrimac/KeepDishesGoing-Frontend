import {useMutation} from "@tanstack/react-query";
import {api} from "../services/api.ts";

export type EditDishRequest = {
    name: string;
    description: string;
    price: number;
    pictureUrl: string;
};

export function useEditDish() {
    return useMutation({
        mutationFn: async ({
                               restaurantId,
                               dishId,
                               payload,
                           }: {
            restaurantId: string;
            dishId: string;
            payload: EditDishRequest;
        }) => {
            const response = await api.patch(
                `/api/restaurants/${restaurantId}/menu/dishes/${dishId}/edit`,
                payload
            );
            return response.data;
        },
    });
}
