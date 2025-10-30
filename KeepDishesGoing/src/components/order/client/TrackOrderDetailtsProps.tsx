interface TrackOrderDetailsProps {
    status: string;
    totalPrice: number;
}

/**
 * TrackOrderDetails
 * Shows order status and total amount.
 */
export default function TrackOrderDetails({
                                              status,
                                              totalPrice,
                                          }: TrackOrderDetailsProps) {
    const statusClass =
        status === "PAID"
            ? "bg-green-100 text-green-700"
            : "bg-yellow-100 text-yellow-700";

    return (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-6">
            <div className="flex items-center justify-between mb-4">
                <span className="font-medium text-gray-900">Status:</span>
                <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${statusClass}`}
                >
          {status}
        </span>
            </div>

            <div className="flex items-center justify-between">
                <span className="font-medium text-gray-900">Total:</span>
                <p>€{totalPrice?.toFixed(2) ?? "0.00"}</p>
            </div>
        </div>
    );
}
