import type {RestaurantOrderStatus} from "../../../model/restaurantOrders.ts";

export const statusColor = (s: RestaurantOrderStatus) => {
    switch (s) {
        case "SUBMITTED":
            return "bg-amber-100 text-amber-800 border-amber-200";
        case "ACCEPTED":
            return "bg-emerald-100 text-emerald-800 border-emerald-200";
        case "REJECTED":
            return "bg-rose-100 text-rose-800 border-rose-200";
        case "READY_FOR_PICKUP":
            return "bg-blue-100 text-blue-800 border-blue-200";
    }
};

export const statusLabel = (s: RestaurantOrderStatus) => {
    switch (s) {
        case "SUBMITTED":
            return "Pending";
        case "ACCEPTED":
            return "Accepted";
        case "REJECTED":
            return "Rejected";
        case "READY_FOR_PICKUP":
            return "Ready";
    }
};

export const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
};
