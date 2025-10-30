import type {RestaurantOrderStatus} from "../../../model/restaurantOrders.ts";

interface OrdersFilterProps {
    status: RestaurantOrderStatus | undefined;
    setStatus: (status: RestaurantOrderStatus | undefined) => void;
    refetch: () => void;
}

/**
 * OrdersFilter
 * Controls order filtering by status and manual refresh.
 */
export default function OrdersFilter({
                                         status,
                                         setStatus,
                                         refetch,
                                     }: OrdersFilterProps) {
    return (
        <div className="bg-card border border-border rounded-lg p-6 mb-6 shadow-sm">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <label className="text-sm font-medium text-foreground">
                        Filter by status:
                    </label>
                    <select
                        className="border border-input rounded-md px-4 py-2 bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                        value={status ?? ""}
                        onChange={(e) =>
                            setStatus(
                                (e.target.value || undefined) as RestaurantOrderStatus | undefined
                            )
                        }
                    >
                        <option value="">All Orders</option>
                        <option value="SUBMITTED">Pending</option>
                        <option value="ACCEPTED">Accepted</option>
                        <option value="READY_FOR_PICKUP">Ready for Pickup</option>
                        <option value="REJECTED">Rejected</option>
                    </select>
                </div>

                <button
                    onClick={refetch}
                    className="inline-flex items-center gap-2 px-4 py-2 border border-input rounded-md bg-background hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                </button>
            </div>
        </div>
    );
}
