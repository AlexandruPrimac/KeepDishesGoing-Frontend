import {Clock, DollarSign, Mail, MapPin, Utensils} from "lucide-react";
import type {Restaurant} from "../../../../model/restaurant.ts";


export default function RestaurantHeader({restaurant}: { restaurant: Restaurant }) {
    const isOpen =
        restaurant.status === "OPEN_BY_SCHEDULE" ||
        restaurant.status === "OPEN_MANUALLY";

    return (
        <section className="container mx-auto px-4 pb-8">
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <div className="relative h-64 md:h-80 bg-muted">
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

                <div className="p-6 md:p-8 space-y-6">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                        <div className="space-y-3">
                            <h1 className="text-3xl md:text-4xl font-serif font-bold">
                                {restaurant.name}
                            </h1>

                            <div className="text-muted-foreground space-y-2">
                                <div className="flex items-center gap-2">
                                    <Utensils className="h-4 w-4"/>
                                    <span>{restaurant.cuisineType}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <DollarSign className="h-4 w-4"/>
                                    <span>{restaurant.priceCategory}</span>
                                </div>
                            </div>

                            {/* Contact */}
                            <div className="text-muted-foreground space-y-2">
                                <div className="flex items-center gap-2">
                                    <Mail className="h-4 w-4"/>
                                    <span>
                                        Contact:{" "}
                                        <a
                                            href={`mailto:${restaurant.contactEmail}`}
                                            className="underline hover:text-primary"
                                        >
                                            {restaurant.contactEmail}
                                        </a>
                                    </span>
                                </div>

                                <div className="flex items-center gap-2 text-sm">
                                    <MapPin className="h-4 w-4"/>
                                    <span>
                                        {restaurant.street} {restaurant.number},{" "}
                                        {restaurant.postalCode} {restaurant.city}
                                    </span>
                                </div>
                            </div>

                            {/* Prep time + city */}
                            <div className="flex flex-wrap gap-4 text-sm">
                                <div className="flex items-center gap-2">
                                    <Clock className="h-4 w-4 text-muted-foreground"/>
                                    <span>Avg prep: {restaurant.preparationTime} min</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <MapPin className="h-4 w-4 text-muted-foreground"/>
                                    <span>{restaurant.city}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
