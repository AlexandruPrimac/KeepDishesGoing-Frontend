import OrderSummaryItem from "./OrderSummaryItem";
import type {BasketItem} from "../../model/basket.ts";

interface OrderSummaryProps {
    items: BasketItem[];
    total: number;
}

/**
 * Displays a summary of all items in the order with the total price
 */
export default function OrderSummary({ items, total }: OrderSummaryProps) {
    return (
        <div className="bg-white shadow-sm rounded-lg p-6 mb-6 border border-gray-200">
            <h2 className="text-lg font-semibold mb-4">Order Summary</h2>

            <div className="divide-y divide-gray-100">
                {items.map((item) => (
                    <OrderSummaryItem key={item.dishId} item={item} />
                ))}
            </div>

            {/* Total price */}
            <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-200">
                <p className="text-lg font-medium text-gray-900">Total</p>
                <p className="text-xl font-bold text-primary">
                    €{total.toFixed(2)}
                </p>
            </div>
        </div>
    );
}