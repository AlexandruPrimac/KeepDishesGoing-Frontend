import {fetchRestaurantMenuClient} from "../../../services/menuService.ts";
import {useQuery} from "@tanstack/react-query";
import type {MenuDto} from "../../../model/menu.ts";

export function useRestaurantMenuClient(id: string) {
    return useQuery<MenuDto>({
        queryKey: ["restaurantMenuClient", id],
        queryFn: () => fetchRestaurantMenuClient(id),
        enabled: !!id,
    });
}
