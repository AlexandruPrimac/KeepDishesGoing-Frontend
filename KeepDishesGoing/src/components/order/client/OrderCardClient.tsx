import { Link } from "react-router-dom";
import type { Order } from "../../../model/order.ts";

/**
 * OrderCardClient
 * Displays brief information about a single order with a link to details.
 */
interface OrderCardProps {
    order: Order;
}

export default function OrderCardClient({ order }: OrderCardProps) {
    const statusClass =
        order.status === "PAID"
            ? "text-green-600"
            : order.status === "SUBMITTED"
                ? "text-yellow-600"
                : "text-gray-500";

    return (
        <div className="bg-white shadow-sm p-5 rounded-xl border border-gray-200 flex justify-between items-center hover:shadow-md transition">
            <div>
                <p className="font-semibold text-lg">
                    Order #{order.id.slice(0, 8)}
                </p>
                <p className="text-sm text-muted-foreground">
                    {order.customerName} — {order.email}
                </p>
                <p className="text-sm text-muted-foreground">
                    Total: <span className="font-medium">€{order.totalPrice}</span>
                </p>
                <p className={`text-sm font-semibold mt-1 ${statusClass}`}>
                    Status: {order.status}
                </p>
            </div>

            <Link
                to={`/orders/${order.id}`}
                className="text-primary font-medium hover:underline"
            >
                View →
            </Link>
        </div>
    );
}
