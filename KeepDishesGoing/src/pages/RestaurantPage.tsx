// Mock restaurant data
import {Link, useParams} from "react-router";
import Navbar from "../components/Navbar.tsx";
import {ArrowLeft, Clock, DollarSign, Mail, MapPin, Utensils} from "lucide-react";
import Footer from "../components/Footer.tsx";
import {useRestaurantById} from "../hooks/useRestaurantById.ts";
import {useRestaurantMenu} from "../hooks/useRestaurantMenu.ts";


export default function RestaurantPage() {
    const {id} = useParams<{ id: string }>();

    const {data: restaurant, isLoading, isError} = useRestaurantById(id!);
    const {data: menu, isLoading: isMenuLoading} = useRestaurantMenu(id!);

    if (isLoading || isMenuLoading) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center text-muted-foreground">
                <p>Loading restaurant details...</p>
            </div>
        );
    }

    if (isError || !restaurant) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center text-red-500">
                <p>Failed to load restaurant data.</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen">
            <Navbar/>

            {/* Back Button */}
            <div className="container mx-auto px-4 py-4">
                <Link
                    to="/restaurants"
                    className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                    <ArrowLeft className="h-4 w-4"/>
                    <span>Back to restaurants</span>
                </Link>
            </div>

            {/* Restaurant Header */}
            <section className="container mx-auto px-4 pb-8">
                <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                    {/* Image + status badge */}
                    <div className="relative h-64 md:h-80 bg-muted">
                        <img
                            src={restaurant.pictureUrl || "/placeholder.svg"}
                            alt={restaurant.name}
                            className="w-full h-full object-cover"
                        />

                        {/* Open/Closed badge – same style as owner dashboard */}
                        <div className="absolute top-4 right-4">
        <span
            className={`px-3 py-1 rounded-full text-sm font-medium ${
                restaurant.status === "OPEN_BY_SCHEDULE" ||
                restaurant.status === "OPEN_MANUALLY"
                    ? "bg-green-500/90 text-white"
                    : "bg-red-500/90 text-white"
            }`}
        >
          {restaurant.status.startsWith("OPEN") ? "Open" : "Closed"}
        </span>
                        </div>
                    </div>

                    {/* Restaurant Info */}
                    <div className="p-6 md:p-8 space-y-6">
                        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                            <div className="space-y-3">
                                <div className="flex items-center gap-3">
                                    <h1 className="text-3xl md:text-4xl font-serif font-bold">
                                        {restaurant.name}
                                    </h1>
                                </div>

                                {/* Cuisine + Price */}
                                <div className="text-muted-foreground max-w-2xl space-y-2">
                                    <div className="flex items-center gap-2">
                                        <Utensils className="h-4 w-4" />
                                        <span>{restaurant.cuisineType}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <DollarSign className="h-4 w-4" />
                                        <span>{restaurant.priceCategory}</span>
                                    </div>
                                </div>

                                {/* Contact Info */}
                                <div className="text-muted-foreground max-w-2xl space-y-2">
                                    {/* Contact Email */}
                                    <div className="flex items-center gap-2">
                                        <Mail className="h-4 w-4" />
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

                                    {/* Address */}
                                    <div className="flex items-center gap-2 text-sm">
                                        <MapPin className="h-4 w-4" />
                                        <span>
                {restaurant.address.street} {restaurant.address.number},{" "}
                                            {restaurant.address.postalCode} {restaurant.address.city}
              </span>
                                    </div>
                                </div>

                                {/* Prep time and city */}
                                <div className="flex flex-wrap gap-4 text-sm">
                                    <div className="flex items-center gap-2">
                                        <Clock className="h-4 w-4 text-muted-foreground" />
                                        <span>Avg prep: {restaurant.preparationTimeMinutes} min</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <MapPin className="h-4 w-4 text-muted-foreground" />
                                        <span>{restaurant.address.city}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Menu Section */}
            <section className="py-12">
                <div className="container mx-auto px-4">
                    <h2 className="text-2xl font-serif font-bold mb-6">Menu</h2>

                    {!menu?.dishes || Object.keys(menu.dishes).length === 0 ? (
                        <div className="text-muted-foreground text-center">
                            <p>No dishes available yet for this restaurant.</p>
                        </div>
                    ) : (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {Object.values(menu.dishes).map((dish: any) => (
                                <div
                                    key={dish.id.id}
                                    className={`bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow ${
                                        dish.state !== "PUBLISHED" ? "opacity-60" : ""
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
                                            disabled={dish.state !== "PUBLISHED"}
                                            className="w-full py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            {dish.state === "PUBLISHED" ? "Add to Basket" : "Unavailable"}
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            <Footer/>
        </div>
    );
}