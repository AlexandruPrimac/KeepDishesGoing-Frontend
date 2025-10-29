import type {RestaurantOrderStatus, RestaurantOrderView} from "../model/restaurantOrders.ts";
import {api} from "./api.ts";

export const OwnerOrdersService = {
    async listByStatus(restaurantId: string, status?: RestaurantOrderStatus) {
        const res = await api.get<RestaurantOrderView[]>("/api/owner/orders/all", {
            params: {restaurantId, ...(status ? {status} : {})},
        });
        return res.data;
    },

    async accept(orderId: string, restaurantId: string) {
        const res = await api.post<{ status: string }>(
            `/api/owner/orders/${orderId}/accept`,
            null,
            {params: {restaurantId}},
        );
        return res.data;
    },

    async reject(orderId: string, restaurantId: string, reason: string) {
        const res = await api.post<{ status: string; reason: string }>(
            `/api/owner/orders/${orderId}/reject`,
            {reason},
            {params: {restaurantId}},
        );
        return res.data;
    },

    async ready(orderId: string, restaurantId: string) {
        const res = await api.post<{ status: string }>(
            `/api/owner/orders/${orderId}/ready`,
            null,
            {params: {restaurantId}},
        );
        return res.data;
    },
};