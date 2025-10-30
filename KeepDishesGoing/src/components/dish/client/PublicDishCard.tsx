import { ShoppingCart, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { Dish } from "../../../model/dish.ts";
import { useBasket } from "../../../hooks/basket/useBasket.ts";

interface PublicDishCardProps {
    dish: Dish;
    restaurantId: string;
}

export default function PublicDishCard({ dish, restaurantId }: PublicDishCardProps) {
    const isAvailable = dish.state === "PUBLISHED";
    const { addDish } = useBasket();
    const [justAdded, setJustAdded] = useState(false);

    async function handleAddToBasket() {
        try {
            await addDish({
                restaurantId,
                dishId: Number(dish.id),
                dishName: dish.name,
                price: dish.price,
                quantity: 1,
            });

            toast.success(`Added "${dish.name}" to basket`);
            setJustAdded(true);
            setTimeout(() => setJustAdded(false), 1500); // reset after 1.5s
        } catch (err) {
            toast.error("Failed to add to basket");
            console.error(err);
        }
    }

    return (
        <div
            className={`bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow ${
                !isAvailable ? "opacity-60" : ""
            }`}
        >
            <div
                className="h-48 bg-cover bg-center"
                style={{
                    backgroundImage: `url(${dish.pictureUrl ?? "/placeholder.png"})`,
                }}
            />

            <div className="p-5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-semibold">{dish.name}</h3>
                    <span className="text-lg font-bold whitespace-nowrap">
            €{dish.price.toFixed(2)}
          </span>
                </div>

                <p className="text-sm text-muted-foreground line-clamp-2">
                    {dish.description}
                </p>

                <button
                    disabled={!isAvailable}
                    onClick={handleAddToBasket}
                    className={`w-full py-2 rounded-lg font-medium flex items-center justify-center gap-2 transition-all ${
                        justAdded
                            ? "bg-green-500 text-white scale-105"
                            : "bg-primary text-primary-foreground hover:bg-primary/90"
                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                    {justAdded ? (
                        <>
                            <CheckCircle2 className="w-4 h-4" />
                            Added!
                        </>
                    ) : (
                        <>
                            <ShoppingCart className="w-4 h-4" />
                            {isAvailable ? "Add to Basket" : "Unavailable"}
                        </>
                    )}
                </button>
            </div>
        </div>
    );
}
