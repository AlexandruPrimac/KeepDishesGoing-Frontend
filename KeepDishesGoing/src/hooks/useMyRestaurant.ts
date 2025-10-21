import { useQuery } from "@tanstack/react-query";
import {api} from "../services/api.ts";

export type RestaurantDto = {
    id: { id: string };
    ownerId: { id: string };
    name: string;
    address: {
        street: string;
        number: string;
        postalCode: string;
        city: string;
    };
    contactEmail: string;
    pictureUrl: string;
    cuisineType: string;
    priceCategory: string;
    preparationTimeMinutes: number;
    openingHours: { schedule: Record<string, string> };
    status: string;
};

export function useMyRestaurant() {
    return useQuery<RestaurantDto | null>({
        queryKey: ["myRestaurant"],
        queryFn: async () => {
            try {
                const response = await api.get("/api/restaurants/my");
                return response.data;
            } catch (err: any) {
                if (err.response?.status === 404) return null;
                throw err;
            }
        },
    });
}
