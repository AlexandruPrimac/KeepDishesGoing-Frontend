import { useQuery } from "@tanstack/react-query";
import { validateBasket } from "../../services/checkoutService";

export function useBasketValidation(enabled = true) {
    return useQuery({
        queryKey: ["basket-validation"],
        queryFn: validateBasket,
        enabled,
        refetchOnWindowFocus: true, // automatically revalidate if user switches tabs
        staleTime: 0,
    });
}
