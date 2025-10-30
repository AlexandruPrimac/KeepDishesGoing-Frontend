import {useQuery} from "@tanstack/react-query";
import {fetchRestaurantMenu} from "../../../services/menuService.ts";
import type {MenuDto} from "../../../model/menu.ts"; // optional

export function useRestaurantMenuOwner(id: string) {
    return useQuery<MenuDto>({
        queryKey: ["restaurantMenu", id],
        queryFn: () => fetchRestaurantMenu(id),
        enabled: !!id, // only fetch when restaurantId exists
    });
}
