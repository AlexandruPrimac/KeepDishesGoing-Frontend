export interface BaseOrder {
    orderId: string;
    restaurantId: string;
    customerName: string;
    totalPrice: number | string; // ✅ allow both
    status: string;
    placedAt: string;
}