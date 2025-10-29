export type RestaurantOrderStatus =
    | "SUBMITTED"
    | "ACCEPTED"
    | "REJECTED"
    | "READY_FOR_PICKUP";

export interface RestaurantOrderItem {
    id: string;        // UUID
    dishId: number;
    name: string;
    quantity: number;
    price: string;     // number or string depending on API
}

export interface RestaurantOrderView {
    orderId: string;             // UUID
    restaurantId: string;        // UUID
    customerName: string;
    deliveryAddress: string;
    totalPrice: string;
    status: RestaurantOrderStatus;
    placedAt: string;
    rejectionReason?: string | null;
    items: RestaurantOrderItem[];
}