import type {RestaurantOrderStatus} from "../../model/restaurantOrders.ts";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {OwnerOrdersService} from "../../services/ownerOrdersService.ts";

const qk = {
    orders: (restaurantId: string, status?: RestaurantOrderStatus) => [
        "owner-orders",
        restaurantId,
        status,
    ] as const,
};

export function useOwnerOrders(restaurantId: string, status?: RestaurantOrderStatus) {
    return useQuery({
        queryKey: qk.orders(restaurantId, status),
        queryFn: () => OwnerOrdersService.listByStatus(restaurantId, status),
        staleTime: 10_000,
        refetchInterval: 15_000,
    });
}

export function useAcceptOrder(restaurantId: string, status?: RestaurantOrderStatus) {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (orderId: string) => OwnerOrdersService.accept(orderId, restaurantId),
        onSuccess: () => qc.invalidateQueries({queryKey: qk.orders(restaurantId, status)}),
    });
}

export function useRejectOrder(restaurantId: string, status?: RestaurantOrderStatus) {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: ({orderId, reason}: { orderId: string; reason: string }) =>
            OwnerOrdersService.reject(orderId, restaurantId, reason),
        onSuccess: () => qc.invalidateQueries({queryKey: qk.orders(restaurantId, status)}),
    });
}

export function useReadyOrder(restaurantId: string, status?: RestaurantOrderStatus) {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (orderId: string) => OwnerOrdersService.ready(orderId, restaurantId),
        onSuccess: () => qc.invalidateQueries({queryKey: qk.orders(restaurantId, status)}),
    });
}