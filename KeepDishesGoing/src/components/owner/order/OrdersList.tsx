import { ListChecks } from "lucide-react";

import OrderCard from "./OrderCard.tsx";
import type {RestaurantOrderView} from "../../../model/restaurantOrders.ts";

/**
 * Props for the OrdersList component.
 * - orders: list of Order objects for the current restaurant
 * - restaurantId: ID of the restaurant
 * - accept, reject, ready: mutation handlers for order actions
 */
interface OrdersListProps {
    orders: RestaurantOrderView[];
    restaurantId: string;
    accept: {
        mutate: (orderId: string) => void;
        isPending?: boolean;
    };
    reject: {
        mutate: (payload: { orderId: string; reason: string }) => void;
        isPending?: boolean;
    };
    ready: {
        mutate: (orderId: string) => void;
        isPending?: boolean;
    };
}

/**
 * OrdersList
 * Displays a list of orders for a restaurant owner, or a fallback empty state.
 */
export default function OrdersList({
                                       orders,
                                       restaurantId,
                                       accept,
                                       reject,
                                       ready,
                                   }: OrdersListProps) {
    if (!orders || orders.length === 0) {
        return (
            <div className="bg-card border border-border rounded-lg p-12 text-center">
                <ListChecks className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground text-lg">No orders found.</p>
                <p className="text-muted-foreground text-sm mt-2">
                    Orders will appear here when customers place them.
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {orders.map((order) => (
                <OrderCard
                    key={order.orderId}
                    order={order}
                    restaurantId={restaurantId}
                    accept={accept}
                    reject={reject}
                    ready={ready}
                />
            ))}
        </div>
    );
}
