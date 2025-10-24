import type {DishDto} from "./dish";

export type MenuDto = {
    id: { id: string };
    restaurantId: { id: string };
    dishes: Record<string, DishDto>; // object with dishId as key
};