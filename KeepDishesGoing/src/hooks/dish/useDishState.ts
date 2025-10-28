import {useMutation, useQueryClient} from "@tanstack/react-query";
import {updateDishState} from "../../services/dishService.ts";
import {toast} from "sonner";

export function useDishState() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
                         restaurantId,
                         dishId,
                         action,
                     }: {
            restaurantId: string;
            dishId: string;
            action: "publish" | "unpublish" | "outOfStock";
        }) => updateDishState(restaurantId, dishId, action),

        onSuccess: (_, { restaurantId, action }) => {
            // ✅ Refresh all menu / dish queries for this restaurant
            queryClient.invalidateQueries({ queryKey: ["restaurantMenu", restaurantId] });
            queryClient.invalidateQueries({ queryKey: ["sortedDishes", restaurantId] });
            queryClient.invalidateQueries({ queryKey: ["filteredDishes", restaurantId] });

            // ✅ User feedback toast
            toast.success(
                action === "publish"
                    ? "✅ Dish published successfully!"
                    : action === "unpublish"
                        ? "📦 Dish unpublished."
                        : "🚫 Dish marked as out of stock."
            );
        },

        onError: (error: any) => {
            const message =
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Failed to update dish state.";
            toast.error(message);
        },
    });
}
