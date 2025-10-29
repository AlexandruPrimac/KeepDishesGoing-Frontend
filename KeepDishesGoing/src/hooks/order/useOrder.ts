import { useQuery } from "@tanstack/react-query";
import { getOrderById } from "../../services/orderService";

export function useOrder(orderId: string) {
    return useQuery({
        queryKey: ["order", orderId],
        queryFn: () => getOrderById(orderId),
        enabled: !!orderId, // only fetch when we actually have an ID
    });
}
