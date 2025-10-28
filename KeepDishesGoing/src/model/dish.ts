// dish.ts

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

// Matches backend JSON (nested ID object)
export interface DishDto {
    id?: { id: string } | string;
    name: string;
    type: string;
    tags?: string;
    description?: string;
    price: number;
    pictureUrl?: string;
    state: string;
}

// For editing
export interface DishEditDto {
    name: string;
    description: string;
    price: number;
    pictureUrl: string;
}

// Mapper: flattens backend DTO -> frontend Dish
export function mapDishDto(dto: DishDto): Dish {
    const validTypes = ["STARTER", "MAIN", "DESSERT"] as const;
    const normalizedType = validTypes.includes(dto.type as DishType)
        ? (dto.type as DishType)
        : "MAIN";

    // handle multiple possible id formats safely
    const flattenedId =
        (typeof dto.id === "object" && "id" in dto.id && dto.id.id) ||
        (dto as any).dishId || // fallback if backend uses "dishId"
        dto.id ||
        "";

    return {
        id: flattenedId?.toString() ?? "", // ✅ safe call
        name: dto.name ?? "Unnamed Dish",
        description: dto.description ?? "",
        price: dto.price ?? 0,
        pictureUrl: dto.pictureUrl ?? "",
        tags: dto.tags ?? "",
        type: normalizedType,
        state: dto.state ?? "UNPUBLISHED",
    };
}
