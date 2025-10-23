import { useMutation } from "@tanstack/react-query";

export function usePublishDish() {
    return useMutation({
        mutationFn: ({ restaurantId, dishId }: { restaurantId: string; dishId: number }) =>
            publishDish(restaurantId, dishId),
    });
}

export function useUnpublishDish() {
    return useMutation({
        mutationFn: ({ restaurantId, dishId }: { restaurantId: string; dishId: number }) =>
            unpublishDish(restaurantId, dishId),
    });
}

export function useOutOfStockDish() {
    return useMutation({
        mutationFn: ({ restaurantId, dishId }: { restaurantId: string; dishId: number }) =>
            markDishOutOfStock(restaurantId, dishId),
    });
}

import { api } from "../services/api.ts";

export async function publishDish(restaurantId: string, dishId: number) {
    const response = await api.patch(
        `/api/restaurants/${restaurantId}/menu/dishes/${dishId}/publish`
    );
    return response.data;
}

export async function unpublishDish(restaurantId: string, dishId: number) {
    const response = await api.patch(
        `/api/restaurants/${restaurantId}/menu/dishes/${dishId}/unpublish`
    );
    return response.data;
}

export async function markDishOutOfStock(restaurantId: string, dishId: number) {
    const response = await api.patch(
        `/api/restaurants/${restaurantId}/menu/dishes/${dishId}/outOfStock`
    );
    return response.data;
}
