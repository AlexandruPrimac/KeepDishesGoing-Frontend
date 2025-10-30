// components/basket/BasketSummary.tsx
import {Trash2} from "lucide-react";

interface BasketSummaryProps {
    totalPrice: number;
    onClear: () => void;
    onCheckout: () => void;
}

/**
 * Displays basket total price with clear and checkout action buttons
 */
export default function BasketSummary({totalPrice, onClear, onCheckout}: BasketSummaryProps) {
    return (
        <div className="flex justify-between items-center mt-8 border-t border-gray-200 pt-4">
            {/* Total price */}
            <p className="text-xl font-bold">
                Total: €{totalPrice.toFixed(2)}
            </p>

            {/* Action buttons */}
            <div className="flex gap-3">
                <button
                    onClick={onClear}
                    className="flex items-center gap-2 bg-gray-200 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-300 transition"
                    aria-label="Clear basket"
                >
                    <Trash2 className="w-4 h-4"/> Clear
                </button>
                <button
                    onClick={onCheckout}
                    className="bg-primary text-white px-6 py-2 rounded-md font-medium hover:bg-primary/90 transition"
                >
                    Checkout
                </button>
            </div>
        </div>
    );
}