import { useQuery } from "@tanstack/react-query";
import {api} from "../services/api.ts";


export function useRestaurantMenu(id: string) {
    return useQuery({
        queryKey: ["restaurantMenu", id],
        queryFn: async () => {
            const response = await api.get(`/api/restaurants/${id}/menu`);
            return response.data;
        },
        enabled: !!id,
    });
}