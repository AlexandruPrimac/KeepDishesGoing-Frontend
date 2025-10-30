import { useState } from "react";
import PublicDishCard from "../../dish/client/PublicDishCard.tsx";
import DishFilters from "../../dish/client/DishFilters.tsx";
import DishSorting from "../../dish/client/DishSorting.tsx";
import { useDishes } from "../../../hooks/dish/client/useDishes.ts";
import type { Dish } from "../../../model/dish.ts";

interface RestaurantMenuSectionProps {
    restaurantId: string;
    initialDishes?: Dish[];
}

export default function RestaurantMenuSection({
                                                  restaurantId,
                                                  initialDishes = [],
                                              }: RestaurantMenuSectionProps) {
    const [selectedType, setSelectedType] = useState("ALL TYPES");
    const [selectedTags, setSelectedTags] = useState<string[]>([]);
    const [sortBy, setSortBy] = useState("price");
    const [sortDirection, setSortDirection] = useState("asc");

    const effectiveType = selectedType === "ALL TYPES" ? undefined : selectedType;

    // Fetch live dishes with filters/sorting
    const { data: fetchedDishes = [], isLoading } = useDishes(
        restaurantId,
        effectiveType,
        selectedTags.length > 0 ? selectedTags : undefined,
        sortBy,
        sortDirection
    );

    // Decide which set to render: preloaded or fetched
    const dishes = fetchedDishes.length > 0 ? fetchedDishes : initialDishes;

    return (
        <section className="py-12">
            <div className="container mx-auto px-4">
                <h2 className="text-2xl font-serif font-bold mb-6 text-center">Menu</h2>

                {/* Filters + Sorting */}
                <div className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-5 px-4 items-start">
                        <div className="flex justify-center md:justify-start">
                            <DishFilters
                                selectedType={selectedType}
                                setSelectedType={setSelectedType}
                                selectedTags={selectedTags}
                                setSelectedTags={setSelectedTags}
                            />
                        </div>

                        <div className="flex justify-center md:justify-end">
                            <DishSorting
                                sortBy={sortBy}
                                setSortBy={setSortBy}
                                sortDirection={sortDirection}
                                setSortDirection={setSortDirection}
                            />
                        </div>
                    </div>
                </div>

                {/* Dishes grid */}
                {isLoading ? (
                    <p className="text-center text-muted-foreground mt-6">Loading dishes...</p>
                ) : dishes.length === 0 ? (
                    <p className="text-center text-muted-foreground mt-6">No dishes found.</p>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                        {dishes.map((dish: Dish) => (
                            <PublicDishCard
                                key={dish.id}
                                dish={dish}
                                restaurantId={restaurantId}
                            />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
