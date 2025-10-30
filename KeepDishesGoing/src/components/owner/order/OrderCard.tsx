import {Clock, MapPin} from "lucide-react";
import {OrderActions} from "../OrderActions.tsx";
import {formatDateTime, statusColor, statusLabel} from "./OrderUtils.tsx";


/**
 * OrderCardClient
 * Displays individual order details and available owner actions.
 */
export default function OrderCard({
                                      order,
                                      restaurantId,
                                      accept,
                                      reject,
                                      ready,
                                  }: any) {
    return (
        <div
            className="bg-card border border-border rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
            <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                    <div>
                        <h3 className="font-semibold text-lg mb-2">{order.customerName}</h3>
                        <div className="flex items-start gap-2 text-sm text-muted-foreground mb-1">
                            <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0"/>
                            <span>{order.deliveryAddress}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Clock className="h-4 w-4 flex-shrink-0"/>
                            <span>{formatDateTime(order.placedAt)}</span>
                        </div>
                    </div>

                    <div className="text-right">
            <span
                className={`inline-flex items-center px-3 py-1 text-xs font-medium rounded-full border ${statusColor(
                    order.status
                )}`}
            >
              {statusLabel(order.status)}
            </span>
                        <p className="text-lg font-bold mt-2">
                            {Number(order.totalPrice).toFixed(2)} €
                        </p>
                    </div>
                </div>

                {/* Order Items */}
                <div className="mb-4 pb-4 border-b border-border">
                    <h4 className="text-sm font-medium text-muted-foreground mb-2">
                        Order Items:
                    </h4>
                    <div className="space-y-1">
                        {order.items.map((i: any) => (
                            <div key={i.id} className="flex justify-between text-sm">
                <span>
                  <span className="font-medium">{i.quantity}×</span> {i.name}
                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Rejection Reason */}
                {order.rejectionReason && (
                    <div className="mb-4 p-3 bg-rose-50 border border-rose-200 rounded-md">
                        <p className="text-xs font-medium text-rose-800">Rejection Reason:</p>
                        <p className="text-sm text-rose-700">{order.rejectionReason}</p>
                    </div>
                )}

                {/* Actions */}
                <OrderActions
                    orderId={order.orderId}
                    restaurantId={restaurantId}
                    status={order.status}
                    accept={accept}
                    reject={reject}
                    ready={ready}
                />
            </div>
        </div>
    );
}
