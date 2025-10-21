import { useQuery } from "@tanstack/react-query";
import {api} from "../services/api.ts";


export function useRestaurantById(id: string) {
    return useQuery({
        queryKey: ["restaurant", id],
        queryFn: async () => {
            const response = await api.get(`/api/restaurants/restaurant/${id}`);
            return response.data;
        },
        enabled: !!id, // only fetch when id is defined
    });
}