import Navbar from "../components/common/Navbar.tsx";
import Footer from "../components/common/Footer.tsx";
import {ArrowLeft, Clock, ListChecks, MapPin, RefreshCw} from "lucide-react";
import {Link, useParams} from "react-router";
import {useState} from "react";
import type {RestaurantOrderStatus} from "../model/restaurantOrders.ts";
import {useAcceptOrder, useOwnerOrders, useReadyOrder, useRejectOrder} from "../hooks/order/useOwnerOrders.ts";
import {OrderActions} from "../components/owner/OrderActions.tsx";


export default function OwnerOrdersPage() {
    const {id: restaurantId} = useParams<{ id: string }>();
    const [status, setStatus] = useState<RestaurantOrderStatus | undefined>("SUBMITTED");

    const {data: orders, isLoading, isError, refetch} = useOwnerOrders(restaurantId!, status);
    const accept = useAcceptOrder(restaurantId!, status);
    const reject = useRejectOrder(restaurantId!, status);
    const ready = useReadyOrder(restaurantId!, status);

    const statusColor = (s: RestaurantOrderStatus) => {
        switch (s) {
            case "SUBMITTED":
                return "bg-amber-100 text-amber-800 border-amber-200";
            case "ACCEPTED":
                return "bg-emerald-100 text-emerald-800 border-emerald-200";
            case "REJECTED":
                return "bg-rose-100 text-rose-800 border-rose-200";
            case "READY_FOR_PICKUP":
                return "bg-blue-100 text-blue-800 border-blue-200";
        }
    };

    const statusLabel = (s: RestaurantOrderStatus) => {
        switch (s) {
            case "SUBMITTED":
                return "Pending";
            case "ACCEPTED":
                return "Accepted";
            case "REJECTED":
                return "Rejected";
            case "READY_FOR_PICKUP":
                return "Ready";
        }
    };

    const formatDateTime = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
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

            <main className="flex-1 container mx-auto px-4 py-8">
                {/* Header */}
                <div className="mb-8">
                    <Link
                        to="/owner/dashboard"
                        className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4"
                    >
                        <ArrowLeft className="h-4 w-4"/>
                        Back to Dashboard
                    </Link>

                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-4xl font-serif font-bold mb-1 flex items-center gap-3">
                                <ListChecks className="h-8 w-8"/>
                                Order Management
                            </h1>
                            <p className="text-muted-foreground">Review and manage incoming orders</p>
                        </div>
                    </div>
                </div>

                {/* Filters Card */}
                <div className="bg-card border border-border rounded-lg p-6 mb-6 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <label className="text-sm font-medium text-foreground">Filter by status:</label>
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
                            onClick={() => refetch()}
                            className="inline-flex items-center gap-2 px-4 py-2 border border-input rounded-md bg-background hover:bg-accent hover:text-accent-foreground transition-colors"
                        >
                            <RefreshCw className="h-4 w-4"/>
                            Refresh
                        </button>
                    </div>
                </div>

                {/* Orders Section */}
                <section>
                    {(!orders || orders.length === 0) ? (
                        <div className="bg-card border border-border rounded-lg p-12 text-center">
                            <ListChecks className="h-12 w-12 text-muted-foreground mx-auto mb-4"/>
                            <p className="text-muted-foreground text-lg">No orders found.</p>
                            <p className="text-muted-foreground text-sm mt-2">
                                Orders will appear here when customers place them.
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {orders.map((order) => (
                                <div key={order.orderId} className="bg-card border border-border rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                                    <div className="p-6">
                                        <div className="flex items-start justify-between mb-4">
                                            <div>
                                                <h3 className="font-semibold text-lg mb-2">{order.customerName}</h3>
                                                <div className="flex items-start gap-2 text-sm text-muted-foreground mb-1">
                                                    <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0"/>
                                                    <span>{order.deliveryAddress}</span>
                                                </div>
                                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                    <Clock className="h-4 w-4 flex-shrink-0"/>
                                                    <span>{formatDateTime(order.placedAt)}</span>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <span className={`inline-flex items-center px-3 py-1 text-xs font-medium rounded-full border ${statusColor(order.status)}`}>
                                                    {statusLabel(order.status)}
                                                </span>
                                                <p className="text-lg font-bold mt-2">{Number(order.totalPrice).toFixed(2)} €</p>
                                            </div>
                                        </div>

                                        {/* Order Items */}
                                        <div className="mb-4 pb-4 border-b border-border">
                                            <h4 className="text-sm font-medium text-muted-foreground mb-2">Order Items:</h4>
                                            <div className="space-y-1">
                                                {order.items.map((i) => (
                                                    <div key={i.id} className="flex justify-between text-sm">
                                                        <span>
                                                            <span className="font-medium">{i.quantity}×</span> {i.name}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Rejection Reason */}
                                        {order.rejectionReason && (
                                            <div className="mb-4 p-3 bg-rose-50 border border-rose-200 rounded-md">
                                                <p className="text-xs font-medium text-rose-800">Rejection Reason:</p>
                                                <p className="text-sm text-rose-700">{order.rejectionReason}</p>
                                            </div>
                                        )}

                                        {/* Actions */}
                                        <OrderActions
                                            orderId={order.orderId}
                                            restaurantId={restaurantId!}
                                            status={order.status}
                                            accept={accept}
                                            reject={reject}
                                            ready={ready}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </main>

            <Footer/>
        </div>
    );
}