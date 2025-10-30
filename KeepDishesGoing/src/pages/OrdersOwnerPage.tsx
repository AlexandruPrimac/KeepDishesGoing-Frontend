import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import type { RestaurantOrderStatus } from "../model/restaurantOrders";
import {
    useAcceptOrder,
    useOwnerOrders,
    useReadyOrder,
    useRejectOrder,
} from "../hooks/order/useOwnerOrders";
import {toast} from "sonner";
import OrdersHeader from "../components/order/owner/OrdersHeader.tsx";
import OrdersFilter from "../components/order/owner/OrdersFilter.tsx";
import OrdersList from "../components/order/owner/OrdersList.tsx";


/**
 * OwnerOrdersPage
 * Displays all restaurant orders for a specific restaurant owner.
 * Allows filtering by status and performing actions like accept, reject, or mark ready.
 */
export default function OwnerOrdersPage() {
    const { id: restaurantId } = useParams<{ id: string }>();
    const [status, setStatus] = useState<RestaurantOrderStatus | undefined>(
        "SUBMITTED"
    );

    const {
        data: orders,
        isLoading,
        isError,
        refetch,
    } = useOwnerOrders(restaurantId!, status);
    const accept = useAcceptOrder(restaurantId!, status);
    const reject = useRejectOrder(restaurantId!, status);
    const ready = useReadyOrder(restaurantId!, status);

    // Handle errors with toast notification
    useEffect(() => {
        if (isError) toast.error("Failed to load orders. Please try again later.");
    }, [isError]);

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar />

            <main className="flex-1 container mx-auto px-4 py-8">
                <OrdersHeader />
                <OrdersFilter status={status} setStatus={setStatus} refetch={refetch} />

                {!isLoading && orders && (
                    <OrdersList
                        orders={orders}
                        restaurantId={restaurantId!}
                        accept={accept}
                        reject={reject}
                        ready={ready}
                    />
                )}

                {isLoading && (
                    <div className="flex items-center justify-center text-muted-foreground py-20">
                        Loading orders...
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
}
