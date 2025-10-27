import {DollarSign, MapPin, Utensils} from "lucide-react";
import type {Restaurant} from "../../model/restaurant.ts";


export default function RestaurantOverview({restaurant}: { restaurant: Restaurant }) {
    const isOpen =
        restaurant.status === "OPEN_BY_SCHEDULE" ||
        restaurant.status === "MANUALLY_OPEN";

    return (
        <div className="mb-8 border border-border rounded-lg overflow-hidden">
            <div className="relative h-48 bg-muted">
                <img
                    src={restaurant.pictureUrl || "/placeholder.svg"}
                    alt={restaurant.name}
                    className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4">
          <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                  isOpen ? "bg-green-500/90 text-white" : "bg-red-500/90 text-white"
              }`}
          >
            {isOpen ? "Open" : "Closed"}
          </span>
                </div>
            </div>

            <div className="p-6">
                <h2 className="text-2xl font-serif font-bold mb-2">{restaurant.name}</h2>

                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                    <Utensils className="h-4 w-4"/>
                    <span>{restaurant.cuisineType}</span>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                    <DollarSign className="h-4 w-4"/>
                    <span>{restaurant.priceCategory}</span>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4"/>
                    <span>
                        {restaurant.address.street} {restaurant.address.number},{" "}
                        {restaurant.address.postalCode} {restaurant.address.city}
                    </span>
                </div>
            </div>
        </div>
    );
}
