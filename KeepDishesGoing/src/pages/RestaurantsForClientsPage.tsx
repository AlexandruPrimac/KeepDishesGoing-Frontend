import Navbar from "../components/Navbar.tsx";
import {Clock, MapPin, Search, Timer, Utensils} from "lucide-react";
import Footer from "../components/Footer.tsx";
import {useMemo, useState} from "react";
import {useAllRestaurants} from "../hooks/useAllRestaurants.ts";
import {Link} from "react-router";

export default function RestaurantsForClientsPage() {
    const {data: restaurants, isLoading, isError} = useAllRestaurants();

    // 🔍 Search and filters
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCuisine, setSelectedCuisine] = useState<string>("All Cuisines");
    const [maxPrepTime, setMaxPrepTime] = useState<number>(60);

    // 🧑‍🍳 All cuisine types
    const cuisineTypes = [
        "All Cuisines",
        "Italian",
        "Mexican",
        "Indian",
        "Japanese",
        "Chinese",
        "French",
        "German",
        "Spanish",
        "Portuguese",
        "English",
        "Other",
    ];

    // 🧠 Filter logic
    const filteredRestaurants = useMemo(() => {
        if (!restaurants) return [];

        return restaurants.filter((r) => {
            const matchesCuisine =
                !selectedCuisine ||
                selectedCuisine === "All Cuisines" ||
                r.cuisineType.toLowerCase() === selectedCuisine.toLowerCase();

            const matchesSearch =
                r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                r.cuisineType.toLowerCase().includes(searchTerm.toLowerCase()) ||
                r.address.city.toLowerCase().includes(searchTerm.toLowerCase());

            const matchesPrepTime = r.preparationTimeMinutes <= maxPrepTime;

            return matchesCuisine && matchesSearch && matchesPrepTime;
        });
    }, [restaurants, selectedCuisine, searchTerm, maxPrepTime]);

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar/>

            {/* Hero Section */}
            <section className="bg-secondary/30 py-12 md:py-16">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center space-y-6">
                        <h1 className="text-4xl md:text-5xl font-serif font-bold">
                            Discover our selection of Restaurants
                        </h1>
                        <p className="text-lg text-muted-foreground">
                            Browse curated restaurants offering exceptional dishes delivered
                            directly to your door
                        </p>

                        {/* Search Bar */}
                        <div
                            className="bg-white rounded-lg border border-gray-200 p-2 flex items-center gap-2 max-w-2xl mx-auto">
                            <Search className="h-5 w-5 text-muted-foreground ml-2"/>
                            <input
                                type="text"
                                placeholder="Search restaurants or cuisines..."
                                className="flex-1 px-2 py-2 outline-none"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <button
                                onClick={() => setSearchTerm("")}
                                className="bg-primary text-primary-foreground px-6 py-2 rounded-md font-medium hover:bg-primary/90 transition-colors"
                            >
                                Clear
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Filters */}
            <section className="border-b border-gray-200 bg-white sticky top-0 z-10 shadow-sm">
                <div className="container mx-auto px-4 py-5 space-y-5">
                    {/* Cuisine Buttons */}
                    <div className="flex flex-wrap gap-3 justify-center">
                        {cuisineTypes.map((type) => (
                            <button
                                key={type}
                                onClick={() =>
                                    setSelectedCuisine(type === selectedCuisine ? "All Cuisines" : type)
                                }
                                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 shadow-sm 
                  ${
                                    selectedCuisine === type
                                        ? "bg-primary text-primary-foreground shadow-md scale-105"
                                        : "bg-gray-100 text-gray-700 hover:bg-primary/10 hover:text-primary"
                                }`}
                            >
                                {type}
                            </button>
                        ))}
                    </div>

                    {/* Preparation Time Slider */}
                    <div className="flex flex-col md:flex-row md:items-center md:justify-center gap-6">
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <Timer className="h-4 w-4"/>
                            <span className="text-sm font-medium">
                Max Preparation Time:{" "}
                                <span className="text-foreground font-semibold">
                  {maxPrepTime} min
                </span>
              </span>
                        </div>

                        <div className="relative w-full md:w-1/2">
                            <input
                                type="range"
                                min={0}
                                max={120}
                                step={5}
                                value={maxPrepTime}
                                onChange={(e) => setMaxPrepTime(Number(e.target.value))}
                                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary transition-all"
                                style={{
                                    background: `linear-gradient(to right, var(--primary) ${
                                        (maxPrepTime / 120) * 100
                                    }%, #e5e7eb ${(maxPrepTime / 120) * 100}%)`,
                                }}
                            />
                            <div className="flex justify-between text-xs text-muted-foreground mt-1 px-1">
                                <span>0</span>
                                <span>60</span>
                                <span>120</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Restaurant List */}
            <section className="py-12 flex-1">
                <div className="container mx-auto px-4">
                    {isLoading && (
                        <p className="text-center text-muted-foreground">
                            Loading restaurants...
                        </p>
                    )}

                    {isError && (
                        <p className="text-center text-red-500">
                            ⚠️ Failed to load restaurants. Please try again later.
                        </p>
                    )}

                    {!isLoading && filteredRestaurants.length === 0 && (
                        <div className="text-center mt-12 text-muted-foreground">
                            <p>No restaurants found matching your criteria.</p>
                        </div>
                    )}

                    {!isLoading && filteredRestaurants.length > 0 && (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredRestaurants.map((restaurant) => {
                                // ✅ Only show if open or closed (same logic as owner dashboard)
                                const isOpen =
                                    restaurant.status === "OPEN_BY_SCHEDULE" ||
                                    restaurant.status === "MANUALLY_OPEN";

                                return (
                                    <Link
                                        key={restaurant.id.id}
                                        to={`/restaurant/${restaurant.id.id}`}
                                        className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                                    >
                                        <div className="h-48 bg-muted relative">
                                            <img
                                                src={restaurant.pictureUrl}
                                                alt={restaurant.name}
                                                className="w-full h-full object-cover"
                                            />

                                            {/* 🟢 / 🔴 Open-Closed Badge */}
                                            <span
                                                className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-medium ${
                                                    isOpen
                                                        ? "bg-green-500 text-white"
                                                        : "bg-red-500 text-white"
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
                                                <Utensils className="h-4 w-4"/>
                                                <span>{restaurant.cuisineType}</span>
                                            </p>

                                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                                <div className="flex items-center gap-1">
                                                    <MapPin className="h-4 w-4"/>
                                                    <span>
                      {restaurant.address.city},{" "}
                                                        {restaurant.address.street} {restaurant.address.number}
                    </span>
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <Clock className="h-4 w-4"/>
                                                    <span>{restaurant.preparationTimeMinutes} min</span>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    )}
                </div>
            </section>

            <Footer/>
        </div>
    );
}