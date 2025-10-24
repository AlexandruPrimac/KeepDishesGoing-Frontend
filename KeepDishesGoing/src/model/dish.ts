export interface Dish {
    id: string;
    name: string;
    type: "STARTER" | "MAIN" | "DESSERT";
    tags?: string;
    description?: string;
    price: number;
    pictureUrl?: string;
    state: string;
}

export type DishType = "STARTER" | "MAIN" | "DESSERT";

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

// Mapper
export function mapDishDto(dto: DishDto): Dish {
    const validTypes = ["STARTER", "MAIN", "DESSERT"] as const;
    const normalizedType = validTypes.includes(dto.type as DishType)
        ? (dto.type as DishType)
        : "MAIN"; // fallback if backend sends something unexpected

    return {
        id: dto.id.id.toString(),
        name: dto.name,
        description: dto.description,
        price: dto.price,
        pictureUrl: dto.pictureUrl,
        tags: dto.tags,
        type: normalizedType,
        state: dto.state,
    };
}