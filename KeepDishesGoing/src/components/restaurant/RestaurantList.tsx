import RestaurantCard from "./RestaurantCard.tsx";

interface RestaurantListProps {
    restaurants: any[];
    isLoading: boolean;
    isError: boolean;
}

export default function RestaurantList({
                                           restaurants,
                                           isLoading,
                                           isError,
                                       }: RestaurantListProps) {
    if (isLoading) {
        return <p className="text-center text-muted-foreground">Loading restaurants...</p>;
    }

    if (isError) {
        return (
            <p className="text-center text-red-500">
                ⚠️ Failed to load restaurants. Please try again later.
            </p>
        );
    }

    if (!isLoading && restaurants.length === 0) {
        return (
            <div className="text-center mt-12 text-muted-foreground">
                <p>No restaurants found matching your criteria.</p>
            </div>
        );
    }

    return (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {restaurants.map((restaurant) => (
                <RestaurantCard key={restaurant.id.id} restaurant={restaurant}/>
            ))}
        </div>
    );
}
