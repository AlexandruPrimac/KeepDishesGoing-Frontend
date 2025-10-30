// components/basket/BasketItem.tsx
import {X} from "lucide-react";
import type {BasketItem} from "../../model/basket.ts";

interface BasketItemProps {
    item: BasketItem;
    onRemove: (dishId: number) => void;
}

/**
 * Displays a single item in the basket with quantity, price, and remove button
 */
export default function BasketItem({item, onRemove}: BasketItemProps) {
    return (
        <div className="flex justify-between items-center border-b border-gray-200 py-4">
            <div className="flex items-center gap-4">
                {/* Dish image placeholder */}
                <div
                    className="w-16 h-16 bg-gray-100 rounded-md flex items-center justify-center text-gray-400 text-xs">
                    Img
                </div>

                {/* Dish details */}
                <div>
                    <p className="font-medium text-lg">{item.name}</p>
                    <p className="text-sm text-muted-foreground">
                        Qty: {item.quantity} × €{item.price.toFixed(2)}
                    </p>
                </div>
            </div>

            <div className="flex items-center gap-4">
                {/* Item subtotal */}
                <p className="font-semibold text-gray-900 text-lg">
                    €{(item.quantity * item.price).toFixed(2)}
                </p>

                {/* Remove item button */}
                <button
                    onClick={() => onRemove(item.dishId)}
                    className="text-gray-400 hover:text-red-500 transition"
                    title="Remove item"
                    aria-label={`Remove ${item.name} from basket`}
                >
                    <X className="w-5 h-5"/>
                </button>
            </div>
        </div>
    );
}