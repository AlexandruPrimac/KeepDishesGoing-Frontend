import {Link, useParams} from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import {Loader2} from "lucide-react";
import {useOrder} from "../hooks/order/useOrder";
import TrackOrderHeader from "../components/order/client/TrackOrderHeader.tsx";
import TrackOrderCustomerInfo from "../components/order/client/TrackOrderCustomerInfo.tsx";
import TrackOrderDetails from "../components/order/client/TrackOrderDetailtsProps.tsx";

/**
 * TrackOrderPage
 * Displays detailed tracking information for a specific customer order.
 * Fetches order data using the orderId from URL params.
 */
export default function TrackOrderPage() {
    const {orderId} = useParams();
    const {data: order, isLoading, isError} = useOrder(orderId!);

    // Loading state
    if (isLoading) {
        return (
            <div className="min-h-screen flex flex-col">
                <Navbar/>
                <main className="flex-grow flex items-center justify-center">
                    <Loader2 className="animate-spin w-8 h-8 text-primary"/>
                </main>
                <Footer/>
            </div>
        );
    }

    // Error or missing order state
    if (isError || !order) {
        return (
            <div className="min-h-screen flex flex-col">
                <Navbar/>
                <main className="flex flex-col items-center justify-center flex-grow text-center">
                    <p className="text-muted-foreground mb-4">
                        Could not load your order. Please try again later.
                    </p>
                    <Link
                        to="/restaurants"
                        className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90"
                    >
                        Back to Restaurants
                    </Link>
                </main>
                <Footer/>
            </div>
        );
    }

    // Main order view
    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar/>

            <main className="flex-grow container mx-auto px-4 py-10 max-w-3xl">
                {/* Header with title and ID */}
                <TrackOrderHeader orderId={order.id}/>

                {/* Status and total summary */}
                <TrackOrderDetails status={order.status} totalPrice={order.totalPrice}/>

                {/* Customer info */}
                <TrackOrderCustomerInfo
                    name={order.customerName}
                    email={order.email}
                />

                {/* Back link */}
                <div className="text-center mt-10">
                    <Link
                        to="/restaurants"
                        className="inline-flex items-center gap-2 bg-primary text-white px-6 py-2 rounded-md hover:bg-primary/90 transition"
                    >
                        Back to Restaurants
                    </Link>
                </div>
            </main>

            <Footer/>
        </div>
    );
}
