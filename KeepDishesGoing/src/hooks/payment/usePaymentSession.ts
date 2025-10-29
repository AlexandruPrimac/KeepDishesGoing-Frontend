import {useMutation} from "@tanstack/react-query";
import {createPaymentSession} from "../../services/paymentService.ts";

export function usePaymentSession() {
    return useMutation({
        mutationFn: (orderId: string) => createPaymentSession(orderId),
    });
}