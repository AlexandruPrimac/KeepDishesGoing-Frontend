import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import { Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import {useOrders} from "../hooks/order/useAllOrders.ts";

export default function OrdersClientPage() {
    const { data: orders, isLoading, isError } = useOrders();

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar />

            <main className="flex-grow container mx-auto px-4 py-10">
                <h1 className="text-3xl font-serif font-bold mb-6">My Orders</h1>

                {isLoading && (
                    <div className="flex justify-center py-10">
                        <Loader2 className="animate-spin w-6 h-6 text-primary" />
                    </div>
                )}

                {isError && (
                    <p className="text-red-600 text-center">Failed to load orders 😞</p>
                )}

                {!isLoading && orders?.length === 0 && (
                    <p className="text-muted-foreground text-center">
                        You haven’t placed any orders yet.
                    </p>
                )}

                {!isLoading && orders?.length > 0 && (
                    <div className="grid gap-4">
                        {orders.map((order: any) => (
                            <div
                                key={order.id}
                                className="bg-white shadow-sm p-5 rounded-xl border border-gray-200 flex justify-between items-center hover:shadow-md transition"
                            >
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
                                    <p
                                        className={`text-sm font-semibold mt-1 ${
                                            order.status === "PAID"
                                                ? "text-green-600"
                                                : order.status === "SUBMITTED"
                                                    ? "text-yellow-600"
                                                    : "text-gray-500"
                                        }`}
                                    >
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
                        ))}
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
}
