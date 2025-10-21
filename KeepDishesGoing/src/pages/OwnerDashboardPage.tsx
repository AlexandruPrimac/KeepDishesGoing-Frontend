import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {Calendar, ChefHat, ClipboardList, Clock, MapPin, Package, Plus, Settings, Utensils} from "lucide-react";
import {Link} from "react-router";
import {useMyRestaurant} from "../hooks/useMyRestaurant.ts";

export default function OwnerDashboard() {
    const { data: restaurant, isLoading, isError } = useMyRestaurant();

    if (isLoading)
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <p className="text-muted-foreground">Loading your restaurant...</p>
            </div>
        );

    if (isError)
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <p className="text-red-500">
                    ⚠️ Failed to load your restaurant. Please try again later.
                </p>
            </div>
        );

    // 🟡 No restaurant created yet
    if (!restaurant) {
        return (
            <div className="min-h-screen flex flex-col bg-background">
                <Navbar />
                <main className="flex-1 container mx-auto px-4 py-16">
                    <div className="max-w-2xl mx-auto text-center">
                        <div className="mb-8">
                            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-muted mb-6">
                                <ChefHat className="h-10 w-10 text-muted-foreground" />
                            </div>
                            <h1 className="text-4xl font-serif font-bold mb-4">
                                Welcome to Your Dashboard
                            </h1>
                            <p className="text-lg text-muted-foreground mb-8">
                                You don’t have a restaurant yet. To start managing your menu and
                                orders, please create your restaurant profile.
                            </p>
                        </div>

                        <Link
                            to="/restaurant/create"
                            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-medium hover:bg-primary/90 transition-colors text-lg"
                        >
                            <Plus className="h-5 w-5" />
                            Create Your Restaurant
                        </Link>

                        <div className="mt-12 grid md:grid-cols-3 gap-6 text-left">
                            <div className="p-6 border border-border rounded-lg">
                                <ChefHat className="h-8 w-8 mb-4 text-primary" />
                                <h3 className="font-semibold mb-2">Restaurant Profile</h3>
                                <p className="text-sm text-muted-foreground">
                                    Set up your restaurant details, cuisine type, and opening
                                    hours.
                                </p>
                            </div>
                            <div className="p-6 border border-border rounded-lg">
                                <Utensils className="h-8 w-8 mb-4 text-primary" />
                                <h3 className="font-semibold mb-2">Manage Menu</h3>
                                <p className="text-sm text-muted-foreground">
                                    Add and manage dishes available to customers.
                                </p>
                            </div>
                            <div className="p-6 border border-border rounded-lg">
                                <ClipboardList className="h-8 w-8 mb-4 text-primary" />
                                <h3 className="font-semibold mb-2">Track Orders</h3>
                                <p className="text-sm text-muted-foreground">
                                    Accept orders and update preparation statuses.
                                </p>
                            </div>
                        </div>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    // ✅ Restaurant exists
    const isOpen =
        restaurant.status === "OPEN_BY_SCHEDULE" ||
        restaurant.status === "OPEN_MANUALLY";

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar />

            <main className="flex-1 container mx-auto px-4 py-8">
                <div className="mb-8">
                    <h1 className="text-4xl font-serif font-bold mb-2">
                        Restaurant Dashboard
                    </h1>
                    <p className="text-muted-foreground">
                        Manage your restaurant and orders
                    </p>
                </div>

                {/* Restaurant Overview */}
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
                      isOpen
                          ? "bg-green-500/90 text-white"
                          : "bg-red-500/90 text-white"
                  }`}
              >
                {isOpen ? "Open" : "Closed"}
              </span>
                        </div>
                    </div>

                    <div className="p-6">
                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <h2 className="text-2xl font-serif font-bold mb-2">
                                    {restaurant.name}
                                </h2>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                                    <Utensils className="h-4 w-4" />
                                    <span>{restaurant.cuisineType}</span>
                                    <span className="mx-2">•</span>
                                    <span>{restaurant.priceCategory}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <MapPin className="h-4 w-4" />
                                    <span>
                    {restaurant.address.street} {restaurant.address.number},{" "}
                                        {restaurant.address.postalCode} {restaurant.address.city}
                  </span>
                                </div>
                            </div>
                            <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                                <Settings className="h-5 w-5" />
                            </button>
                        </div>

                        <div className="grid md:grid-cols-3 gap-4 pt-4 border-t border-border">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-muted rounded-lg">
                                    <Package className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">
                                        Published Dishes
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-muted rounded-lg">
                                    <Clock className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Prep Time</p>
                                    <p className="text-xl font-semibold">
                                        {restaurant.preparationTimeMinutes} min
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-amber-100 rounded-lg">
                                    <ClipboardList className="h-5 w-5 text-amber-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">
                                        Pending Changes
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Weekly Schedule */}
                <div className="border border-border rounded-lg p-6">
                    <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                        <Calendar className="h-5 w-5" />
                        Weekly Schedule
                    </h3>
                    <div className="grid md:grid-cols-2 gap-3">
                        {Object.entries(restaurant.openingHours.schedule).map(
                            ([day, hours]) => (
                                <div
                                    key={day}
                                    className="flex items-center justify-between p-3 bg-muted rounded-lg"
                                >
                  <span className="font-medium capitalize">
                    {day.toLowerCase()}
                  </span>
                                    <span
                                        className={
                                            hours === "CLOSED"
                                                ? "text-muted-foreground"
                                                : "text-foreground"
                                        }
                                    >
                    {hours}
                  </span>
                                </div>
                            )
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
