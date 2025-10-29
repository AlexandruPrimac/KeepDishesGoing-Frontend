import {Link, useParams} from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import {useOrder} from "../hooks/order/useOrder";
import {CheckCircle, Loader2} from "lucide-react";

export default function TrackOrderPage() {
    const {orderId} = useParams();
    const {data: order, isLoading, isError} = useOrder(orderId!);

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

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar/>

            <main className="flex-grow container mx-auto px-4 py-10 max-w-3xl">
                <div className="text-center mb-10">
                    <h1 className="text-3xl font-serif font-bold mb-2">
                        Track Your Order
                    </h1>
                    <p className="text-muted-foreground text-sm">
                        Order ID: {order.id}
                    </p>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-6">
                    <div className="flex items-center justify-between mb-4">
                        <span className="font-medium text-gray-900">Status:</span>
                        <span
                            className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                order.status === "PAID"
                                    ? "bg-green-100 text-green-700"
                                    : "bg-yellow-100 text-yellow-700"
                            }`}
                        >
                            {order.status}
                        </span>
                    </div>

                    <div className="flex items-center justify-between">
                        <span className="font-medium text-gray-900">Total:</span>
                        <span className="font-bold text-primary">
                            €{order.total.toFixed(2)}
                        </span>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-6">
                    <h2 className="text-lg font-semibold mb-3">Customer Information</h2>
                    <p>
                        <span className="font-medium">Name:</span>{" "}
                        {order.customer.name}
                    </p>
                    <p>
                        <span className="font-medium">Address:</span>{" "}
                        {order.customer.address}
                    </p>
                    <p>
                        <span className="font-medium">Email:</span>{" "}
                        {order.customer.email}
                    </p>
                </div>

                <div className="text-center mt-10">
                    <Link
                        to="/restaurants"
                        className="inline-flex items-center gap-2 bg-primary text-white px-6 py-2 rounded-md hover:bg-primary/90 transition"
                    >
                        <CheckCircle className="w-5 h-5"/>
                        Back to Restaurants
                    </Link>
                </div>
            </main>

            <Footer/>
        </div>
    );
}
