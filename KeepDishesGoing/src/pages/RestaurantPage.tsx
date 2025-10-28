import {Link, useParams} from "react-router";
import Navbar from "../components/common/Navbar.tsx";
import Footer from "../components/common/Footer.tsx";
import {ArrowLeft} from "lucide-react";
import LoadingScreen from "../components/screens/LoadingScreen.tsx";
import ErrorScreen from "../components/screens/ErrorScreen.tsx";
import RestaurantHeader from "../components/restaurant/RestaurantHeader.tsx";
import RestaurantMenuSection from "../components/restaurant/RestaurantMenuSection.tsx";
import {useRestaurantById} from "../hooks/restaurant/useRestaurantById.ts";
import {type Dish, mapDishDto} from "../model/dish.ts";
import {useRestaurantMenuClient} from "../hooks/menu/useRestaurantMenuClient.ts";
import {mapRestaurantDto} from "../model/restaurant.ts";


export default function RestaurantPage() {
    const {id} = useParams<{ id: string }>();
    const {data: restaurantDto, isLoading, isError} = useRestaurantById(id!);
    const {data: menu, isLoading: isMenuLoading} = useRestaurantMenuClient(id!);

    if (isLoading || isMenuLoading)
        return <LoadingScreen message="Loading restaurant details..."/>;

    if (isError || !restaurantDto)
        return <ErrorScreen message="Failed to load restaurant data."/>;


    const restaurant = mapRestaurantDto(restaurantDto);

    const dishes: Dish[] = Object.values(menu?.dishes || {}).map(mapDishDto);

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar/>

            <div className="container mx-auto px-4 py-4">
                <Link
                    to="/restaurants"
                    className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                    <ArrowLeft className="h-4 w-4"/>
                    <span>Back to restaurants</span>
                </Link>
            </div>

            <RestaurantHeader restaurant={restaurant}/>
            <RestaurantMenuSection restaurantId={id!} initialDishes={dishes} />


            <Footer/>
        </div>
    );
}
