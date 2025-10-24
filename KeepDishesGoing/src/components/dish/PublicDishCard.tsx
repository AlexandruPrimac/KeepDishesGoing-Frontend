import type {Dish} from "../../model/dish.ts";

export default function PublicDishCard({dish}: { dish: Dish }) {
    const isAvailable = dish.state === "PUBLISHED";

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
                    className="w-full py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isAvailable ? "Add to Basket" : "Unavailable"}
                </button>
            </div>
        </div>
    );
}
