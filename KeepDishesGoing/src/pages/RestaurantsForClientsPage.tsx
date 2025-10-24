import RestaurantList from "../components/restaurant/RestaurantList.tsx";
import {useAllRestaurants} from "../hooks/restaurant/useAllRestaurants.ts";
import {useMemo, useState} from "react";
import Navbar from "../components/pageEssentials/Navbar.tsx";
import RestaurantHero from "../components/restaurant/RestaurantsForClients.tsx";
import RestaurantFilters from "../components/restaurant/RestaurantsFilters.tsx";
import Footer from "../components/pageEssentials/Footer.tsx";

export default function RestaurantsForClientsPage() {
    const {data: restaurants, isLoading, isError} = useAllRestaurants();

    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCuisine, setSelectedCuisine] = useState("All Cuisines");
    const [maxPrepTime, setMaxPrepTime] = useState(60);

    const filteredRestaurants = useMemo(() => {
        if (!restaurants) return [];

        return restaurants.filter((r) => {
            const matchesCuisine =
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
            <RestaurantHero searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>
            <RestaurantFilters
                selectedCuisine={selectedCuisine}
                setSelectedCuisine={setSelectedCuisine}
                maxPrepTime={maxPrepTime}
                setMaxPrepTime={setMaxPrepTime}
            />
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
