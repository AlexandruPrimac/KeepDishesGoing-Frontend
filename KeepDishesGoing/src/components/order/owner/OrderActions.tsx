import {useState} from "react";

export function OrderActions({orderId, status, accept, reject, ready}: any) {
    const [reason, setReason] = useState("");
    const [showRejectInput, setShowRejectInput] = useState(false);

    if (status === "SUBMITTED") {
        return (
            <div className="space-y-3">
                <div className="flex gap-3">
                    <button
                        onClick={() => accept.mutate(orderId)}
                        disabled={accept.isPending}
                        className="flex-1 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white px-4 py-2.5 rounded-md font-medium transition-colors"
                    >
                        {accept.isPending ? "Accepting..." : "Accept Order"}
                    </button>
                    <button
                        onClick={() => setShowRejectInput(!showRejectInput)}
                        className="flex-1 bg-rose-600 hover:bg-rose-700 text-white px-4 py-2.5 rounded-md font-medium transition-colors"
                    >
                        Reject Order
                    </button>
                </div>

                {showRejectInput && (
                    <div className="flex gap-3 pt-2">
                        <input
                            className="flex-1 border border-input rounded-md px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                            placeholder="Enter rejection reason (required)"
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                        />
                        <button
                            onClick={() => {
                                if (reason.trim()) {
                                    reject.mutate({orderId, reason});
                                    setShowRejectInput(false);
                                    setReason("");
                                }
                            }}
                            disabled={!reason.trim() || reject.isPending}
                            className="bg-rose-600 hover:bg-rose-700 disabled:bg-rose-400 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                        >
                            {reject.isPending ? "Rejecting..." : "Confirm"}
                        </button>
                    </div>
                )}
            </div>
        );
    }

    if (status === "ACCEPTED") {
        return (
            <button
                onClick={() => ready.mutate(orderId)}
                disabled={ready.isPending}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-4 py-2.5 rounded-md font-medium transition-colors"
            >
                {ready.isPending ? "Updating..." : "Mark as Ready for Pickup"}
            </button>
        );
    }

    return (
        <p className="text-center text-sm text-muted-foreground py-2">
            No actions available
        </p>
    );
}
