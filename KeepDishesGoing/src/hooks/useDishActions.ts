// hooks/useDishActions.ts
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {api} from "../services/api.ts";


export function usePublishDish() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ restaurantId, dishId }: { restaurantId: string; dishId: number }) => {
            const response = await api.patch(
                `/${restaurantId}/menu/dishes/${dishId}/publish`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`,
                    },
                }
            );
            return response.data;
        },
        onSuccess: (_, variables) => {
            // Invalidate and refetch the menu data
            queryClient.invalidateQueries({ queryKey: ['restaurantMenu', variables.restaurantId] });
        },
    });
}

export function useUnpublishDish() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ restaurantId, dishId }: { restaurantId: string; dishId: number }) => {
            const response = await api.patch(
                `/${restaurantId}/menu/dishes/${dishId}/unpublish`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`,
                    },
                }
            );
            return response.data;
        },
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: ['restaurantMenu', variables.restaurantId] });
        },
    });
}

export function useOutOfStockDish() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ restaurantId, dishId }: { restaurantId: string; dishId: number }) => {
            const response = await api.patch(
                `/${restaurantId}/menu/dishes/${dishId}/outOfStock`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`,
                    },
                }
            );
            return response.data;
        },
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: ['restaurantMenu', variables.restaurantId] });
        },
    });
}