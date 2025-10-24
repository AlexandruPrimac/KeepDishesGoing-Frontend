import {useState} from "react";
import Navbar from "../components/common/Navbar.tsx";
import Footer from "../components/common/Footer.tsx";
import RestaurantHero from "../components/restaurant/RestaurantsForClients.tsx";
import RestaurantFilters from "../components/restaurant/RestaurantsFilters.tsx";
import RestaurantList from "../components/restaurant/RestaurantList.tsx";
import {useFilteredRestaurants} from "../hooks/restaurant/useFilteredRestaurants.ts";

export default function RestaurantsForClientsPage() {
    // 🔹 State for filters
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCuisine, setSelectedCuisine] = useState("All Cuisines");
    const [selectedPrice, setSelectedPrice] = useState("All Prices");
    const [maxPrepTime, setMaxPrepTime] = useState(60);

    // 🔹 Fetch restaurants directly from backend (no debounce)
    const {data: restaurants, isLoading, isError} = useFilteredRestaurants(
        selectedCuisine !== "All Cuisines" ? selectedCuisine : undefined,
        selectedPrice !== "All Prices" ? selectedPrice : undefined,
        maxPrepTime
    );

    // 🔹 Local search (frontend filter)
    const filteredRestaurants =
        restaurants?.filter(
            (r) =>
                r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                r.cuisineType.toLowerCase().includes(searchTerm.toLowerCase()) ||
                r.address.city.toLowerCase().includes(searchTerm.toLowerCase())
        ) ?? [];

    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <Navbar/>

            {/* 🔍 Hero + Search */}
            <RestaurantHero searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>

            {/* 🍝 Filters (Cuisine, Price, Time) */}
            <RestaurantFilters
                selectedCuisine={selectedCuisine}
                setSelectedCuisine={setSelectedCuisine}
                selectedPrice={selectedPrice}
                setSelectedPrice={setSelectedPrice}
                maxPrepTime={maxPrepTime}
                setMaxPrepTime={setMaxPrepTime}
            />

            {/* 📋 Restaurant List */}
            <main className="py-12 flex-1">
                <div className="container mx-auto px-4">
                    <RestaurantList
                        restaurants={filteredRestaurants}
                        isLoading={isLoading}
                        isError={isError}
                    />
                </div>
            </main>

            <Footer/>
        </div>
    );
}
