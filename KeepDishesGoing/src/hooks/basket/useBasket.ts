import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
    getBasket,
    addToBasket,
    removeFromBasket,
    clearBasket,
} from "../../services/basketService";

export interface BasketItem {
    dishId: number;
    dishName: string;
    quantity: number;
    price: number;
}

export function useBasket() {
    const queryClient = useQueryClient();

    const basketQuery = useQuery({
        queryKey: ["basket"],
        queryFn: getBasket,
    });

    const addDishMutation = useMutation({
        mutationFn: addToBasket,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["basket"] }),
    });

    const removeDishMutation = useMutation({
        mutationFn: removeFromBasket,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["basket"] }),
    });

    const clearBasketMutation = useMutation({
        mutationFn: clearBasket,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["basket"] }),
    });

    // derived values (safe even if basket is undefined)
    const items: BasketItem[] = basketQuery.data?.items || [];

    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return {
        basket: basketQuery.data,
        items,
        itemCount,
        totalPrice,
        isLoading: basketQuery.isLoading,
        addDish: addDishMutation.mutateAsync,
        removeDish: removeDishMutation.mutateAsync,
        clearBasket: clearBasketMutation.mutateAsync,
    };
}
