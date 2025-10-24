import type {Dish} from "../../model/dish.ts";
import PublicDishCard from "../dish/PublicDishCard.tsx";

export default function RestaurantMenuSection({dishes}: { dishes: Dish[] }) {
    if (!dishes || dishes.length === 0) {
        return (
            <div className="text-muted-foreground text-center">
                <p>No dishes available yet for this restaurant.</p>
            </div>
        );
    }

    return (
        <section className="py-12">
            <div className="container mx-auto px-4">
                <h2 className="text-2xl font-serif font-bold mb-6">Menu</h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {dishes.map((dish) => (
                        <PublicDishCard key={dish.id.id} dish={dish}/>
                    ))}
                </div>
            </div>
        </section>
    );
}
