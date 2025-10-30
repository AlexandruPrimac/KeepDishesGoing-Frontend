import type {BasketItem} from "../../model/basket.ts";

interface OrderSummaryItemProps {
    item: BasketItem;
}

/**
 * Displays a single item in the order summary
 */
export default function OrderSummaryItem({ item }: OrderSummaryItemProps) {
    return (
        <div className="flex justify-between items-center py-3">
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
    );
}