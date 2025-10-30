import type {BaseOrder} from "./baseOrder.ts";

export type RestaurantOrderStatus =
    | "SUBMITTED"
    | "ACCEPTED"
    | "REJECTED"
    | "READY_FOR_PICKUP";

export interface RestaurantOrderItem {
    id: string;
    dishId: number;
    name: string;
    quantity: number;
    price: string;
}

/**
 * What the restaurant owner sees in their dashboard.
 */
export interface RestaurantOrderView extends BaseOrder {
    deliveryAddress: string;
    totalPrice: string; // still string because API sends it as text
    status: RestaurantOrderStatus;
    rejectionReason?: string | null;
    items: RestaurantOrderItem[];
}
