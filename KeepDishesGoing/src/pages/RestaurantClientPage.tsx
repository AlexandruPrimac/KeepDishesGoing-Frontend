import {Link, useParams} from "react-router";
import Navbar from "../components/common/Navbar.tsx";
import Footer from "../components/common/Footer.tsx";
import {ArrowLeft} from "lucide-react";
import LoadingState from "../components/common/LoadingState.tsx";
import ErrorState from "../components/common/ErrorState.tsx";
import RestaurantHeader from "../components/restaurant/owner/dashboard/RestaurantHeader.tsx";
import RestaurantMenuSection from "../components/restaurant/client/RestaurantMenuSection.tsx";
import {useRestaurantById} from "../hooks/restaurant/client/useRestaurantById.ts";
import {type Dish, mapDishDto} from "../model/dish.ts";
import {useRestaurantMenuClient} from "../hooks/menu/client/useRestaurantMenuClient.ts";
import {mapRestaurantDto} from "../model/restaurant.ts";

/**
 * RestaurantClientPage
 * Displays the details of a single restaurant along with its current menu.
 * Uses route parameter `id` to fetch restaurant and menu data.
 */
export default function RestaurantClientPage() {
    // Get restaurant ID from URL
    const {id} = useParams<{ id: string }>();

    // Fetch restaurant details by ID
    const {
        data: restaurantDto,
        isLoading,
        isError,
    } = useRestaurantById(id!);

    // Fetch the restaurant's menu for client view
    const {data: menu, isLoading: isMenuLoading} = useRestaurantMenuClient(id!);

    // Show loading state while either restaurant or menu is still loading
    if (isLoading || isMenuLoading)
        return <LoadingState message="Loading restaurant details..."/>;

    // Show error state if data fails to load
    if (isError || !restaurantDto)
        return <ErrorState message="Failed to load restaurant data."/>;

    // Map DTO to frontend-friendly model
    const restaurant = mapRestaurantDto(restaurantDto);

    // Transform raw dish data into Dish model
    const dishes: Dish[] = Object.values(menu?.dishes || {}).map(mapDishDto);

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar/>

            {/* Navigation link back to restaurant list */}
            <div className="container mx-auto px-4 py-4">
                <Link
                    to="/restaurants"
                    className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                    <ArrowLeft className="h-4 w-4"/>
                    <span>Back to restaurants</span>
                </Link>
            </div>

            {/* Restaurant header section with name, description, etc. */}
            <RestaurantHeader restaurant={restaurant}/>

            {/* Menu section displaying all dishes */}
            <RestaurantMenuSection restaurantId={id!} initialDishes={dishes}/>

            <Footer/>
        </div>
    );
}
