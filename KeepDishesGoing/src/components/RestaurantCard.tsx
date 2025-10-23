import { Clock, MapPin, Utensils } from "lucide-react";
import { Link } from "react-router";

interface RestaurantCardProps {
    restaurant: any; // You can replace this with your Restaurant model
}

export default function RestaurantCard({ restaurant }: RestaurantCardProps) {
    const isOpen =
        restaurant.status === "OPEN_BY_SCHEDULE" || restaurant.status === "MANUALLY_OPEN";

    return (
        <Link
            to={`/restaurant/${restaurant.id.id}`}
            className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
        >
            <div className="h-48 bg-muted relative">
                <img
                    src={restaurant.pictureUrl}
                    alt={restaurant.name}
                    className="w-full h-full object-cover"
                />
                <span
                    className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-medium ${
                        isOpen ? "bg-green-500 text-white" : "bg-red-500 text-white"
                    }`}
                >
          {isOpen ? "Open" : "Closed"}
        </span>
            </div>

            <div className="p-6 space-y-3">
                <div className="flex items-start justify-between">
                    <h3 className="text-xl font-semibold">{restaurant.name}</h3>
                    <span className="text-sm font-medium text-muted-foreground">
            {restaurant.priceCategory}
          </span>
                </div>

                <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <Utensils className="h-4 w-4" />
                    <span>{restaurant.cuisineType}</span>
                </p>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        <span>
              {restaurant.address.city}, {restaurant.address.street}{" "}
                            {restaurant.address.number}
            </span>
                    </div>
                    <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{restaurant.preparationTimeMinutes} min</span>
                    </div>
                </div>
            </div>
        </Link>
    );
}
