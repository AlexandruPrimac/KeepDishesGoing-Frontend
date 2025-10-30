import { useState } from "react";
import Navbar from "../components/common/Navbar.tsx";
import Footer from "../components/common/Footer.tsx";
import RestaurantHero from "../components/restaurant/client/RestaurantsForClients.tsx";
import RestaurantFilters from "../components/restaurant/client/RestaurantsFilters.tsx";
import RestaurantList from "../components/restaurant/client/RestaurantList.tsx";
import { useFilteredRestaurants } from "../hooks/restaurant/client/useFilteredRestaurants.ts";

/**
 * RestaurantsForClientsPage
 * Displays a searchable and filterable list of available restaurants for customers.
 * Combines server-side filtering (via query) with local search (frontend filter).
 */
export default function RestaurantsForClientsPage() {
    // State for client-side search and filter controls
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCuisine, setSelectedCuisine] = useState("All Cuisines");
    const [selectedPrice, setSelectedPrice] = useState("All Prices");
    const [maxPrepTime, setMaxPrepTime] = useState(60);

    // Fetch filtered restaurants directly from backend (reacts instantly to filter changes)
    const {
        data: restaurants,
        isLoading,
        isError,
    } = useFilteredRestaurants(
        selectedCuisine !== "All Cuisines" ? selectedCuisine : undefined,
        selectedPrice !== "All Prices" ? selectedPrice : undefined,
        maxPrepTime
    );

    // Apply an additional local text search on top of the backend filters
    const filteredRestaurants =
        restaurants?.filter(
            (r) =>
                r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                r.cuisineType.toLowerCase().includes(searchTerm.toLowerCase()) ||
                r.address.city.toLowerCase().includes(searchTerm.toLowerCase())
        ) ?? [];

    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <Navbar />

            {/* Hero section with search input */}
            <RestaurantHero searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

            {/* Filter controls for cuisine, price, and preparation time */}
            <RestaurantFilters
                selectedCuisine={selectedCuisine}
                setSelectedCuisine={setSelectedCuisine}
                selectedPrice={selectedPrice}
                setSelectedPrice={setSelectedPrice}
                maxPrepTime={maxPrepTime}
                setMaxPrepTime={setMaxPrepTime}
            />

            {/* Restaurant listing grid */}
            <main className="py-12 flex-1">
                <div className="container mx-auto px-4">
                    <RestaurantList
                        restaurants={filteredRestaurants}
                        isLoading={isLoading}
                        isError={isError}
                    />
                </div>
            </main>

            <Footer />
        </div>
    );
}
