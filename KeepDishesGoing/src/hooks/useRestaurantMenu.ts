import {useQuery} from "@tanstack/react-query";
import {fetchRestaurantMenu} from "../services/menuService";
import type {MenuDto} from "../model/menu"; // optional

export function useRestaurantMenu(id: string) {
    return useQuery<MenuDto>({
        queryKey: ["restaurantMenu", id],
        queryFn: () => fetchRestaurantMenu(id),
        enabled: !!id, // only fetch when restaurantId exists
    });
}
