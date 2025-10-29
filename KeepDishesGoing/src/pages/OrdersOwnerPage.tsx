import Navbar from "../components/common/Navbar.tsx";
import Footer from "../components/common/Footer.tsx";
import {ArrowLeft, ListChecks} from "lucide-react";
import {Link, useParams} from "react-router";
import {useState} from "react";
import type {RestaurantOrderStatus} from "../model/restaurantOrders.ts";
import {useAcceptOrder, useOwnerOrders, useReadyOrder, useRejectOrder} from "../hooks/order/useOwnerOrders.ts";


export default function OwnerOrdersPage() {
    const {id: restaurantId} = useParams<{ id: string }>();
    const [status, setStatus] = useState<RestaurantOrderStatus | undefined>("SUBMITTED");

    const {data: orders, isLoading, isError, refetch} = useOwnerOrders(restaurantId!, status);
    const accept = useAcceptOrder(restaurantId!, status);
    const reject = useRejectOrder(restaurantId!, status);
    const ready = useReadyOrder(restaurantId!, status);

    // Simple helper for status color tags
    const statusColor = (s: RestaurantOrderStatus) => {
        switch (s) {
            case "SUBMITTED":
                return "bg-yellow-100 text-yellow-800";
            case "ACCEPTED":
                return "bg-emerald-100 text-emerald-800";
            case "REJECTED":
                return "bg-rose-100 text-rose-800";
            case "READY_FOR_PICKUP":
                return "bg-indigo-100 text-indigo-800";
        }
    };

    if (isLoading)
        return (
            <div className="min-h-screen flex items-center justify-center text-muted-foreground">
                Loading orders...
            </div>
        );

    if (isError)
        return (
            <div className="min-h-screen flex items-center justify-center text-red-500">
                Failed to load orders.
            </div>
        );

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar/>

            <main className="flex-1 container mx-auto px-4 py-8 space-y-10">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <Link
                        to="/owner/dashboard"
                        className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                        <ArrowLeft className="h-4 w-4"/>
                        Back to Dashboard
                    </Link>

                    <h1 className="text-3xl font-serif font-bold flex items-center gap-2">
                        <ListChecks className="h-6 w-6"/>
                        Manage Orders
                    </h1>
                </div>

                {/* Filters */}
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <label className="text-sm text-muted-foreground">Filter by status:</label>
                        <select
                            className="border rounded-md px-2 py-1"
                            value={status ?? ""}
                            onChange={(e) =>
                                setStatus(
                                    (e.target.value || undefined) as RestaurantOrderStatus | undefined
                                )
                            }
                        >
                            <option value="">All</option>
                            <option value="SUBMITTED">Pending</option>
                            <option value="ACCEPTED">Accepted</option>
                            <option value="READY_FOR_PICKUP">Ready</option>
                            <option value="REJECTED">Rejected</option>
                        </select>
                    </div>

                    <button
                        onClick={() => refetch()}
                        className="px-3 py-1 border rounded hover:bg-accent transition-colors"
                    >
                        Refresh
                    </button>
                </div>

                {/* Orders Table */}
                <section className="space-y-4">
                    {(!orders || orders.length === 0) ? (
                        <p className="text-center text-muted-foreground">No orders found.</p>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full border-separate border-spacing-y-2">
                                <thead>
                                <tr className="text-left text-sm text-muted-foreground">
                                    <th>Customer</th>
                                    <th>Address</th>
                                    <th>Items</th>
                                    <th>Total</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                                </thead>
                                <tbody>
                                {orders.map((order) => (
                                    <tr key={order.orderId} className="bg-white shadow-sm">
                                        <td className="p-3">
                                            <div className="font-medium">{order.customerName}</div>
                                        </td>
                                        <td className="p-3 text-sm">{order.deliveryAddress}</td>
                                        <td className="p-3 text-sm">
                                            {order.items.map((i) => (
                                                <div key={i.id}>
                                                    {i.quantity} × {i.name}
                                                </div>
                                            ))}
                                        </td>
                                        <td className="p-3">{Number(order.totalPrice).toFixed(2)} €</td>
                                        <td className="p-3">
                                                <span
                                                    className={`px-2 py-1 text-xs rounded ${statusColor(order.status)}`}
                                                >
                                                    {order.status}
                                                </span>
                                            {order.rejectionReason && (
                                                <div className="text-xs text-rose-500 mt-1">
                                                    {order.rejectionReason}
                                                </div>
                                            )}
                                        </td>
                                        <td className="p-3">
                                            <OrderActions
                                                orderId={order.orderId}
                                                restaurantId={restaurantId!}
                                                status={order.status}
                                                accept={accept}
                                                reject={reject}
                                                ready={ready}
                                            />
                                        </td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>
            </main>

            <Footer/>
        </div>
    );
}

/** Small inline action component */
function OrderActions({orderId, status, accept, reject, ready}: any) {
    const [reason, setReason] = useState("");

    if (status === "SUBMITTED") {
        return (
            <div className="flex gap-2 items-center">
                <button
                    onClick={() => accept.mutate(orderId)}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1 rounded"
                >
                    Accept
                </button>
                <input
                    className="border rounded px-2 py-1 text-sm"
                    placeholder="Rejection reason"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    style={{width: 150}}
                />
                <button
                    onClick={() =>
                        reject.mutate({
                            orderId,
                            reason: reason || "Rejected by owner",
                        })
                    }
                    className="bg-rose-600 hover:bg-rose-700 text-white px-3 py-1 rounded"
                >
                    Reject
                </button>
            </div>
        );
    }

    if (status === "ACCEPTED") {
        return (
            <button
                onClick={() => ready.mutate(orderId)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1 rounded"
            >
                Mark Ready
            </button>
        );
    }

    return <span className="text-muted-foreground text-sm">No actions</span>;
}
