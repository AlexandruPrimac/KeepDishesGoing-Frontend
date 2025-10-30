interface TrackOrderCustomerInfoProps {
    name: string;
    email: string;
}

/**
 * TrackOrderCustomerInfo
 * Displays basic customer and delivery information for the order.
 */
export default function TrackOrderCustomerInfo({
                                                   name,
                                                   email,
                                               }: TrackOrderCustomerInfoProps) {
    return (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-6">
            <h2 className="text-lg font-semibold mb-3">Customer Information</h2>
            <p>
                <span className="font-medium">Name:</span> {name}
            </p>
            <p>
                <span className="font-medium">Email:</span> {email}
            </p>
        </div>
    );
}
