import {useMutation} from "@tanstack/react-query";
import {createPaymentSession} from "../../services/paymentService.ts";

export function usePaymentSession() {
    return useMutation({
        mutationFn: async (orderId: string) => {
            const res = await createPaymentSession(orderId);
            return res.data; // ✅ ensure you return res.data, not res
        },
    });
}