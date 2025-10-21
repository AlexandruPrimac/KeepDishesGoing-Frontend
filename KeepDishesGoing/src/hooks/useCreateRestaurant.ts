import { useMutation } from "@tanstack/react-query";
import {api} from "../services/api.ts";

export type RestaurantPayload = {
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
    preparationTime: { minutes: number };
    openingHours: {
        schedule: Record<string, string>;
    };
};

export function useCreateRestaurant() {
    return useMutation({
        mutationFn: async (payload: RestaurantPayload) => {
            const response = await api.post("/api/restaurants/create", payload);
            return response.data;
        },
    });
}
