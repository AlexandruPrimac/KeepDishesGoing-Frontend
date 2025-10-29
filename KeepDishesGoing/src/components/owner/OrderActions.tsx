import { useState } from "react";
import {
    useAcceptOrder,
    useReadyOrder,
    useRejectOrder,
} from "../../hooks/order/useOwnerOrders.ts";
import type { RestaurantOrderStatus } from "../../model/restaurantOrders.ts";

export function OrderActions({
                                 orderId,
                                 restaurantId,
                                 status,
                             }: {
    orderId: string;
    restaurantId: string;
    status: RestaurantOrderStatus;
}) {
    const [reason, setReason] = useState("");
    const accept = useAcceptOrder(restaurantId, status);
    const reject = useRejectOrder(restaurantId, status);
    const ready = useReadyOrder(restaurantId, status);

    return (
        <div className="flex flex-col gap-2 items-start">
            {status === "SUBMITTED" && (
                <div className="flex flex-wrap gap-2 items-center">
                    <button
                        className="px-4 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium shadow-sm transition-all"
                        onClick={() => accept.mutate(orderId)}
                        disabled={accept.isPending}
                    >
                        {accept.isPending ? "Accepting..." : "Accept"}
                    </button>

                    <input
                        className="border border-gray-200 rounded-full px-3 py-1 text-sm focus:ring-2 focus:ring-rose-200 transition-all"
                        placeholder="Rejection reason"
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        style={{ width: 180 }}
                    />

                    <button
                        className="px-4 py-1.5 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-sm font-medium shadow-sm transition-all"
                        onClick={() =>
                            reject.mutate({
                                orderId,
                                reason: reason || "Rejected by owner",
                            })
                        }
                        disabled={reject.isPending}
                    >
                        {reject.isPending ? "Rejecting..." : "Reject"}
                    </button>
                </div>
            )}

            {status === "ACCEPTED" && (
                <button
                    className="px-4 py-1.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium shadow-sm transition-all"
                    onClick={() => ready.mutate(orderId)}
                    disabled={ready.isPending}
                >
                    {ready.isPending ? "Updating..." : "Mark Ready"}
                </button>
            )}

            {status === "REJECTED" && (
                <span className="text-rose-700 text-sm font-semibold italic">Rejected</span>
            )}
            {status === "READY_FOR_PICKUP" && (
                <span className="text-indigo-700 text-sm font-semibold italic">Ready for pickup</span>
            )}
        </div>
    );
}
