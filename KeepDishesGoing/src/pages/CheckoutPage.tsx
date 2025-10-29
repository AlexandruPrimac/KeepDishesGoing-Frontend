import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import { useBasket } from "../hooks/basket/useBasket";
import { useBasketValidation } from "../hooks/basket/useBasketValidation";
import { checkoutBasket } from "../services/checkoutService";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { ArrowLeft, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import {usePaymentSession} from "../hooks/payment/usePaymentSession.ts";

export default function CheckoutPage() {
    const { basket } = useBasket();
    const { data: validation, refetch, isFetching } = useBasketValidation(true);
    const checkoutMutation = useMutation({ mutationFn: checkoutBasket });
    const paymentSession = usePaymentSession();

    const [form, setForm] = useState({
        customerName: "",
        address: "",
        phoneNumber: "",
        email: "",
    });

    // 🔁 Auto-toast when basket becomes invalid (reactive feedback)
    useEffect(() => {
        if (validation && !validation.valid) {
            toast.error(validation.message ?? "Some dishes are no longer available.");
        }
    }, [validation]);

    async function handleCheckout() {
        const result = await refetch();
        if (!result.data?.valid) {
            toast.error(result.data?.message ?? "Some dishes are no longer available.");
            return;
        }

        // ✅ Send checkout payload with customer info
        try {
            // 🧾 1️⃣ Create order
            const orderResponse = await checkoutMutation.mutateAsync(form);
            console.log("📦 Order Response:", orderResponse); // 👈 ADD THIS
            toast.success("Order created!");

            // 💳 2️⃣ Start payment
            const orderId = orderResponse?.orderId; // adjust based on console output
            console.log("🆔 Order ID:", orderId); // 👈 ADD THIS

            if (!orderId) throw new Error("Order ID missing after checkout");

            const paymentData = await paymentSession.mutateAsync(orderId);
            console.log("💳 Payment Data:", paymentData); // 👈 ADD THIS

            const { url } = paymentData;
            console.log("🔗 Redirect URL:", url); // 👈 ADD THIS

            if (!url) throw new Error("Payment URL missing");

            window.location.href = url;
        } catch (err) {
            console.error("❌ Error:", err); // 👈 ADD THIS
            toast.error("Checkout or payment failed. Please try again.");
        }
    }

    if (!basket || basket.items.length === 0) {
        return (
            <div className="min-h-screen flex flex-col">
                <Navbar />
                <main className="flex flex-col items-center justify-center flex-grow text-muted-foreground">
                    <ShoppingCart className="w-12 h-12 mb-4 text-gray-400" />
                    <p>Your basket is empty.</p>
                    <Link
                        to="/restaurants"
                        className="mt-4 text-primary hover:underline text-sm font-medium"
                    >
                        Browse restaurants →
                    </Link>
                </main>
                <Footer />
            </div>
        );
    }

    const total = basket.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar />

            <main className="flex-grow container mx-auto px-4 py-10 max-w-3xl">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <Link
                        to="/basket"
                        className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Basket
                    </Link>
                    <h1 className="text-3xl font-serif font-bold text-center">Checkout</h1>
                </div>

                {/* 🧾 Basket summary */}
                <div className="bg-white shadow-sm rounded-lg p-6 mb-6 border border-gray-200">
                    <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
                    <div className="divide-y divide-gray-100">
                        {basket.items.map((item) => (
                            <div
                                key={item.dishId}
                                className="flex justify-between items-center py-3"
                            >
                                <div>
                                    <p className="font-medium text-gray-900">{item.name}</p>
                                    <p className="text-sm text-muted-foreground">
                                        Qty: {item.quantity} × €{item.price.toFixed(2)}
                                    </p>
                                </div>
                                <p className="font-semibold text-gray-900">
                                    €{(item.quantity * item.price).toFixed(2)}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Total */}
                    <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-200">
                        <p className="text-lg font-medium text-gray-900">Total</p>
                        <p className="text-xl font-bold text-primary">
                            €{total.toFixed(2)}
                        </p>
                    </div>
                </div>

                {/* 👤 Customer Info Form */}
                <div className="bg-white shadow-sm rounded-lg p-6 mb-6 border border-gray-200">
                    <h2 className="text-lg font-semibold mb-4">Your Information</h2>

                    <div className="grid gap-4">
                        <input
                            type="text"
                            placeholder="Full Name"
                            value={form.customerName}
                            onChange={(e) =>
                                setForm({ ...form, customerName: e.target.value })
                            }
                            className="p-2 border border-gray-300 rounded-md w-full"
                            required
                        />

                        <input
                            type="text"
                            placeholder="Delivery Address"
                            value={form.address}
                            onChange={(e) =>
                                setForm({ ...form, address: e.target.value })
                            }
                            className="p-2 border border-gray-300 rounded-md w-full"
                            required
                        />

                        <input
                            type="tel"
                            placeholder="Phone Number"
                            value={form.phoneNumber}
                            onChange={(e) =>
                                setForm({ ...form, phoneNumber: e.target.value })
                            }
                            className="p-2 border border-gray-300 rounded-md w-full"
                            required
                        />

                        <input
                            type="email"
                            placeholder="Email Address"
                            value={form.email}
                            onChange={(e) =>
                                setForm({ ...form, email: e.target.value })
                            }
                            className="p-2 border border-gray-300 rounded-md w-full"
                            required
                        />
                    </div>
                </div>

                {/* 🧭 Checkout Button */}
                <button
                    onClick={handleCheckout}
                    disabled={
                        isFetching ||
                        checkoutMutation.isPending ||
                        !validation?.valid ||
                        !form.customerName ||
                        !form.address ||
                        !form.phoneNumber ||
                        !form.email
                    }
                    className={`w-full py-3 rounded-lg font-semibold transition-all shadow-sm ${
                        validation?.valid
                            ? "bg-primary text-white hover:bg-primary/90"
                            : "bg-gray-300 text-gray-600 cursor-not-allowed"
                    }`}
                >
                    {isFetching
                        ? "Validating..."
                        : checkoutMutation.isPending
                            ? "Processing..."
                            : "Confirm and Place Order"}
                </button>
            </main>

            <Footer />
        </div>
    );
}
