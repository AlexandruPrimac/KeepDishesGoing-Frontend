export interface BaseOrder {
    orderId: string;
    restaurantId: string;
    customerName: string;
    totalPrice: number | string;
    status: string;
    placedAt: string;
}