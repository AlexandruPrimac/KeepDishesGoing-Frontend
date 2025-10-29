import { OrderActions } from "./OrderActions";
import type { RestaurantOrderView } from "../../model/restaurantOrders.ts";

export function OrdersTable({
                                data,
                                restaurantId,
                            }: {
    data: RestaurantOrderView[];
    restaurantId: string;
}) {
    return (
        <div className="overflow-x-auto rounded-2xl bg-white shadow-sm border border-gray-100">
            <table className="w-full border-separate border-spacing-y-2 text-sm">
                <thead className="bg-gray-50 text-gray-600">
                <tr>
                    <th className="px-4 py-3 text-left font-semibold">Order</th>
                    <th className="px-4 py-3 text-left font-semibold">Customer</th>
                    <th className="px-4 py-3 text-left font-semibold">Total</th>
                    <th className="px-4 py-3 text-left font-semibold">Status</th>
                    <th className="px-4 py-3 text-left font-semibold">Items</th>
                    <th className="px-4 py-3 text-left font-semibold">Actions</th>
                </tr>
                </thead>
                <tbody>
                {data.map((o) => (
                    <tr
                        key={o.orderId}
                        className="bg-white hover:bg-gray-50 transition-all duration-200 border-t border-gray-100"
                    >
                        <td className="p-4 font-mono text-xs text-gray-500">{o.orderId.slice(0, 8)}</td>
                        <td className="p-4">
                            <div className="font-medium text-gray-800">{o.customerName}</div>
                            <div className="text-xs text-gray-500">{o.deliveryAddress}</div>
                        </td>
                        <td className="p-4 font-semibold text-gray-800">{Number(o.totalPrice).toFixed(2)} €</td>
                        <td className="p-4">
                <span
                    className={`px-2 py-1 text-xs rounded-full font-medium shadow-sm ${
                        o.status === "SUBMITTED"
                            ? "bg-yellow-100 text-yellow-800"
                            : o.status === "ACCEPTED"
                                ? "bg-emerald-100 text-emerald-800"
                                : o.status === "REJECTED"
                                    ? "bg-rose-100 text-rose-800"
                                    : "bg-indigo-100 text-indigo-800"
                    }`}
                >
                  {o.status.replaceAll("_", " ")}
                </span>
                            {o.rejectionReason && (
                                <div className="text-xs text-rose-600 mt-1 italic">
                                    {o.rejectionReason}
                                </div>
                            )}
                        </td>
                        <td className="p-4 text-sm text-gray-700">
                            {o.items.map((i) => (
                                <div key={i.id}>
                                    {i.quantity} × {i.name}{" "}
                                    <span className="text-gray-500 text-xs">
                      ({Number(i.price).toFixed(2)} €)
                    </span>
                                </div>
                            ))}
                        </td>
                        <td className="p-4">
                            <OrderActions
                                orderId={o.orderId}
                                restaurantId={restaurantId}
                                status={o.status}
                            />
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}
