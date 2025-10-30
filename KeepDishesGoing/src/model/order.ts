/**
 * What the customer sees in their orders list.
 */
export interface Order {
    id: string;
    customerName: string;
    email: string;
    totalPrice: number;
    status: "SUBMITTED" | "PAID" | "ACCEPTED" | "REJECTED" | "READY_FOR_PICKUP";
}

