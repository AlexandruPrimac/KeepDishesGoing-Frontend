export interface Restaurant {
    id: { id: string };
    name: string;
    cuisineType: string;
    priceCategory: string;
    pictureUrl?: string;
    address: {
        street: string;
        number: string;
        postalCode: string;
        city: string;
    };
    openingHours: {
        schedule: Record<string, string>;
    };
    preparationTime: { minutes: number };
    status: "OPEN_BY_SCHEDULE" | "MANUALLY_OPEN" | "CLOSED";
}

// Your backend DTO (for example)
export interface RestaurantDto extends Omit<Restaurant, "status"> {
    status: string;
}

// Convert function
export function mapRestaurantDto(dto: RestaurantDto): Restaurant {
    const validStatuses = ["OPEN_BY_SCHEDULE", "MANUALLY_OPEN", "CLOSED"] as const;

    // if dto.status isn’t one of those, fall back to "CLOSED"
    const status = validStatuses.includes(dto.status as any)
        ? (dto.status as Restaurant["status"])
        : "CLOSED";

    return {...dto, status};
}

// For create payload
export interface RestaurantCreateDto {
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
}

export const cuisineTypes = [
    "All Cuisines",
    "Italian",
    "Mexican",
    "Indian",
    "Japanese",
    "Chinese",
    "French",
    "German",
    "Spanish",
    "Portuguese",
    "English",
    "Other",
];

