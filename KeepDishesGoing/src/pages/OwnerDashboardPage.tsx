import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {Calendar, ChefHat, ClipboardList, DollarSign, MapPin, Plus, Settings, Utensils,} from "lucide-react";
import {Link} from "react-router";
import {useMyRestaurant} from "../hooks/useMyRestaurant.ts";
import {useState} from "react";
import {createMenu} from "../hooks/useCreateMenu.ts";
import {useRestaurantMenu} from "../hooks/useRestaurantMenu.ts";

export default function OwnerDashboard() {
    const {data: restaurant, isLoading, isError} = useMyRestaurant();
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<string | null>(null);

    // ✅ Fetch menu from backend
    const {data: menu, isLoading: menuLoading, isError: menuError, refetch} =
        useRestaurantMenu(restaurant?.id.id || "");

    async function handleCreateMenu() {
        if (!restaurant) return;
        try {
            setLoading(true);
            setMessage(null);
            await createMenu(restaurant.id.id);
            setMessage("✅ Menu created successfully!");
            await refetch(); // refresh backend menu state
        } catch (err: any) {
            console.error(err);
            setMessage("❌ Failed to create menu. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    // LOADING & ERROR
    if (isLoading || menuLoading)
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <p className="text-muted-foreground">Loading your restaurant...</p>
            </div>
        );

    if (isError || menuError)
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <p className="text-red-500">
                    ⚠️ Failed to load your restaurant or menu. Please try again later.
                </p>
            </div>
        );

    // 🟡 No restaurant created yet
    if (!restaurant) {
        return (
            <div className="min-h-screen flex flex-col bg-background">
                <Navbar/>
                <main className="flex-1 container mx-auto px-4 py-16">
                    <div className="max-w-2xl mx-auto text-center">
                        <div className="mb-8">
                            <div
                                className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-muted mb-6">
                                <ChefHat className="h-10 w-10 text-muted-foreground"/>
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
                            <Plus className="h-5 w-5"/>
                            Create Your Restaurant
                        </Link>
                    </div>
                </main>
                <Footer/>
            </div>
        );
    }

    // ✅ Restaurant exists
    const isOpen =
        restaurant.status === "OPEN_BY_SCHEDULE" ||
        restaurant.status === "OPEN_MANUALLY";

    const hasMenu = !!menu; // true if menu exists in backend

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar/>

            <main className="flex-1 container mx-auto px-4 py-8">
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-4xl font-serif font-bold mb-1">
                            Restaurant Dashboard
                        </h1>
                        <p className="text-muted-foreground">
                            Manage your restaurant and menu
                        </p>
                    </div>

                    {/* 🔘 Create / Manage Menu Button */}
                    {!hasMenu ? (
                        <button
                            onClick={handleCreateMenu}
                            disabled={loading}
                            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-md font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
                        >
                            <Plus className="h-4 w-4"/>
                            {loading ? "Creating..." : "Create Menu"}
                        </button>
                    ) : (
                        <Link
                            to={`/owner/menu/${restaurant.id.id}`}
                            className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-4 py-2 rounded-md font-medium hover:bg-secondary/90 transition-colors"
                        >
                            <ClipboardList className="h-4 w-4"/>
                            Manage Menu
                        </Link>
                    )}
                </div>

                {message && (
                    <div className="text-center text-sm font-medium text-muted-foreground mb-6">
                        {message}
                    </div>
                )}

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
                            <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                                <Settings className="h-5 w-5"/>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Weekly Schedule */}
                <div className="border border-border rounded-lg p-6">
                    <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                        <Calendar className="h-5 w-5"/>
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

            <Footer/>
        </div>
    );
}
