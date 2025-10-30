import { Link } from "react-router";
import { Utensils } from "lucide-react";
import type { Dish } from "../../../model/dish.ts";

interface DishCardProps {
    dish: Dish;
    restaurantId: string;
    isSelected: boolean;
    onToggleSelect: (id: string) => void;
}

export default function OwnerDishCard({
                                          dish,
                                          restaurantId,
                                          isSelected,
                                          onToggleSelect,
                                      }: DishCardProps) {
    return (
        <div
            className={`rounded-lg border overflow-hidden transition-shadow ${
                isSelected
                    ? "border-blue-500 shadow-lg"
                    : "border-gray-200 hover:shadow-md"
            } bg-white`}
        >
            <Link
                to={`/owner/restaurants/${restaurantId}/dishes/${dish.id}/edit`}
                className="block"
            >
                <div className="h-48 bg-muted relative">
                    <img
                        src={dish.pictureUrl || "/placeholder.png"}
                        alt={dish.name}
                        className="w-full h-full object-cover"
                    />

                    {dish.state && (
                        <span
                            className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-medium ${
                                dish.state === "PUBLISHED"
                                    ? "bg-green-500 text-white"
                                    : dish.state === "OUT_OF_STOCK"
                                        ? "bg-red-500 text-white"
                                        : "bg-gray-400 text-white"
                            }`}
                        >
              {dish.state.replace("_", " ")}
            </span>
                    )}
                </div>

                <div className="p-6 space-y-3">
                    <div className="flex items-start justify-between">
                        <h3 className="text-xl font-semibold">{dish.name}</h3>
                        <span className="text-sm font-medium text-muted-foreground">
              €{dish.price.toFixed(2)}
            </span>
                    </div>

                    <p className="text-sm text-muted-foreground line-clamp-2">
                        {dish.description || "No description provided."}
                    </p>

                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <Utensils className="h-4 w-4" />
                        <span>
              {dish.type}
                            {dish.tags ? ` • ${dish.tags}` : ""}
            </span>
                    </p>
                </div>
            </Link>

            <div className="p-4 border-t flex items-center gap-2">
                {/* ✅ dish.id is a string now */}
                <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => onToggleSelect(dish.id)}
                    className="h-4 w-4 accent-primary"
                />
                <span className="text-sm text-muted-foreground">Select for schedule</span>
            </div>
        </div>
    );
}
