export interface Dish {
    id: { id: number };
    name: string;
    type: "STARTER" | "MAIN" | "DESSERT";
    tags?: string;
    description?: string;
    price: number;
    pictureUrl?: string;
    state?: "PUBLISHED" | "OUT_OF_STOCK" | "UNPUBLISHED";
}

export type DishDto = {
    id: { id: number };
    name: string;
    type: string;
    tags: string;
    description: string;
    price: number;
    pictureUrl: string;
    state: string;
};

export type DishEditDto = {
    name: string;
    description: string;
    price: number;
    pictureUrl: string;
};