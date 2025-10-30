import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import { Loader2 } from "lucide-react";
import { useEffect } from "react";
import { useOrders } from "../hooks/order/useAllOrders";
import {toast} from "sonner";
import OrderCardClient from "../components/order/client/OrderCardClient.tsx";


/**
 * OrdersClientPage
 * Displays all orders placed by the current user.
 * Handles loading and error states, and uses OrderCardClient to render each order.
 */
export default function OrdersClientPage() {
    const { data: orders, isLoading, isError } = useOrders();

    // Show toast notification when an error occurs
    useEffect(() => {
        if (isError) {
            toast.error("Failed to load orders. Please try again later.");
        }
    }, [isError]);

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar />

            <main className="flex-grow container mx-auto px-4 py-10">
                <h1 className="text-3xl font-serif font-bold mb-6">My Orders</h1>

                {/* Loading state */}
                {isLoading && (
                    <div className="flex justify-center py-10">
                        <Loader2 className="animate-spin w-6 h-6 text-primary" />
                    </div>
                )}

                {/* No orders */}
                {!isLoading && !isError && orders?.length === 0 && (
                    <p className="text-muted-foreground text-center">
                        You haven’t placed any orders yet.
                    </p>
                )}

                {/* Orders list */}
                {!isLoading && !isError && orders?.length > 0 && (
                    <div className="grid gap-4">
                        {orders.map((order: any) => (
                            <OrderCardClient key={order.id} order={order} />
                        ))}
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
}
