interface TrackOrderHeaderProps {
    orderId: string;
}

/**
 * TrackOrderHeader
 * Displays the page heading and order identifier.
 */
export default function TrackOrderHeader({orderId}: TrackOrderHeaderProps) {
    return (
        <div className="text-center mb-10">
            <h1 className="text-3xl font-serif font-bold mb-2">Track Your Order</h1>
            <p className="text-muted-foreground text-sm">Order ID: {orderId}</p>
        </div>
    );
}
