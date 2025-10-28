import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import { useBasket } from "../hooks/basket/useBasket";
import { Trash2, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function BasketPage() {
    const { basket, isLoading, clearBasket, removeDish } = useBasket();
    const navigate = useNavigate();

    if (isLoading) {
        return (
            <div className="min-h-screen flex flex-col">
                <Navbar />
                <main className="flex-grow flex items-center justify-center text-muted-foreground">
                    <p>Loading your basket...</p>
                </main>
                <Footer />
            </div>
        );
    }

    if (!basket || !basket.items?.length) {
        return (
            <div className="min-h-screen flex flex-col">
                <Navbar />
                <main className="flex-grow flex flex-col items-center justify-center text-muted-foreground">
                    <p>Your basket is empty.</p>
                </main>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-grow container mx-auto px-4 py-8">
                <h1 className="text-3xl font-serif font-bold mb-6">Your Basket</h1>

                {/* Basket items */}
                <div className="space-y-4">
                    {basket.items.map((item) => (
                        <div
                            key={item.dishId}
                            className="flex justify-between items-center border-b border-gray-200 py-4"
                        >
                            <div className="flex items-center gap-4">
                                {/* Placeholder image */}
                                <div className="w-16 h-16 bg-gray-100 rounded-md flex items-center justify-center text-gray-400 text-xs">
                                    Img
                                </div>
                                <div>
                                    <p className="font-medium text-lg">{item.name}</p>
                                    <p className="text-sm text-muted-foreground">
                                        Qty: {item.quantity} × €{item.price.toFixed(2)}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <p className="font-semibold text-gray-900 text-lg">
                                    €{(item.quantity * item.price).toFixed(2)}
                                </p>

                                {/* 🗑️ Remove dish button */}
                                <button
                                    onClick={() => removeDish(item.dishId)}
                                    className="text-gray-400 hover:text-red-500 transition"
                                    title="Remove item"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* 🧾 Basket footer */}
                <div className="flex justify-between items-center mt-8 border-t border-gray-200 pt-4">
                    <p className="text-xl font-bold">
                        Total: €{basket.totalPrice.toFixed(2)}
                    </p>
                    <div className="flex gap-3">
                        <button
                            onClick={() => clearBasket()}
                            className="flex items-center gap-2 bg-gray-200 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-300 transition"
                        >
                            <Trash2 className="w-4 h-4" /> Clear
                        </button>
                        <button
                            onClick={() => navigate("/checkout")}
                            className="bg-primary text-white px-6 py-2 rounded-md font-medium hover:bg-primary/90 transition"
                        >
                            Checkout
                        </button>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
