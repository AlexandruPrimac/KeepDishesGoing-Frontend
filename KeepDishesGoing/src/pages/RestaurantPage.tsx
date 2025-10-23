import {Link, useParams} from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {ArrowLeft} from "lucide-react";
import LoadingScreen from "../components/LoadingScreen";
import ErrorScreen from "../components/ErrorScreen";
import RestaurantHeader from "../components/RestaurantHeader";
import RestaurantMenuSection from "../components/RestaurantMenuSection";
import {useRestaurantById} from "../hooks/useRestaurantById";
import {useRestaurantMenu} from "../hooks/useRestaurantMenu";
import type {Dish} from "../model/dish.ts";


export default function RestaurantPage() {
    const {id} = useParams<{ id: string }>();
    const {data: restaurant, isLoading, isError} = useRestaurantById(id!);
    const {data: menu, isLoading: isMenuLoading} = useRestaurantMenu(id!);

    if (isLoading || isMenuLoading)
        return <LoadingScreen message="Loading restaurant details..."/>;

    if (isError || !restaurant)
        return <ErrorScreen message="Failed to load restaurant data."/>;

    const dishes: Dish[] = Object.values(menu?.dishes || {});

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
            <RestaurantMenuSection dishes={dishes}/>

            <Footer/>
        </div>
    );
}
