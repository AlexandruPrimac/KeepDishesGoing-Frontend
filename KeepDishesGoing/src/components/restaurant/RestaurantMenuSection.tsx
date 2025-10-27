import { useState } from "react";
import PublicDishCard from "../dish/PublicDishCard";
import DishFilters from "../dish/DishFilters";
import { useFilteredDishes } from "../../hooks/dish/useFilteredDishes";
import type { Dish } from "../../model/dish";

interface Props {
    restaurantId: string;
    initialDishes: Dish[];
}

export default function RestaurantMenuSection({ restaurantId, initialDishes }: Props) {
    const [selectedType, setSelectedType] = useState("ALL TYPES");
    const [selectedTags, setSelectedTags] = useState<string[]>([]);

    const effectiveType = selectedType === "ALL TYPES" ? undefined : selectedType;

    const { data: filteredDishes, isLoading, isFetching } = useFilteredDishes(
        restaurantId,
        effectiveType,
        selectedTags
    );

    // ✅ Use initial dishes first, then replace when filter changes
    const dishes = (effectiveType || selectedTags.length > 0)
        ? filteredDishes ?? []
        : initialDishes;

    return (
        <section className="py-12">
            <div className="container mx-auto px-4">
                <h2 className="text-2xl font-serif font-bold mb-6 text-center">Menu</h2>

                <DishFilters
                    selectedType={selectedType}
                    setSelectedType={setSelectedType}
                    selectedTags={selectedTags}
                    setSelectedTags={setSelectedTags}
                />

                {isLoading || isFetching ? (
                    <p className="text-center text-muted-foreground">Loading dishes...</p>
                ) : dishes.length === 0 ? (
                    <p className="text-center text-muted-foreground">No dishes found.</p>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                        {dishes.map((dish: Dish) => (
                            <PublicDishCard key={dish.id} dish={dish} />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
