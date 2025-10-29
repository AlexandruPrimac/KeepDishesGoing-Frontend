import {useQuery} from "@tanstack/react-query";
import {getAllOrders} from "../../services/orderService";

export function useOrders() {
    return useQuery({
        queryKey: ["orders"],
        queryFn: getAllOrders,
    });
}
