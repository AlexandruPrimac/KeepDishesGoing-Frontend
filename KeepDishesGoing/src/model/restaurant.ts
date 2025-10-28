// ✅ restaurant.ts — final version

// Raw backend DTO (matches exactly what the backend sends)
export interface RestaurantDto {
    id: { id: string };
    ownerId: { id: string };
    name: string;
    contactEmail: string;
    pictureUrl?: string;
    cuisineType: string;
    priceCategory: string;
    preparationTime: number;
    openingHours?: string;
    status: string;
    address: {
        street: string;
        number: string;
        postalCode: string;
        city: string;
    };
}

// Flattened model used throughout the frontend app
export interface Restaurant {
    restaurantId: string;
    ownerId: string;
    name: string;
    contactEmail: string;
    pictureUrl?: string;
    cuisineType: string;
    priceCategory: string;
    preparationTime: number;
    openingHours?: string;
    status: string;
    street: string;
    number: string;
    postalCode: string;
    city: string;
}

// Mapper: converts backend DTO → flattened Restaurant model
export function mapRestaurantDto(dto: RestaurantDto): Restaurant {
    const validStatuses = [
        "OPEN_BY_SCHEDULE",
        "MANUALLY_OPEN",
        "CLOSED",
        "MANUALLY_CLOSED",
    ] as const;

    const status = validStatuses.includes(dto.status as any)
        ? (dto.status as Restaurant["status"])
        : "CLOSED";

    return {
        restaurantId: dto.id?.id ?? "",
        ownerId: dto.ownerId?.id ?? "",
        name: dto.name,
        contactEmail: dto.contactEmail,
        pictureUrl: dto.pictureUrl,
        cuisineType: dto.cuisineType,
        priceCategory: dto.priceCategory,
        preparationTime: dto.preparationTime,
        openingHours: dto.openingHours,
        status,
        street: dto.address?.street ?? "",
        number: dto.address?.number ?? "",
        postalCode: dto.address?.postalCode ?? "",
        city: dto.address?.city ?? "",
    };
}

// DTO for creating a new restaurant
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

// Utility list of supported cuisines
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
