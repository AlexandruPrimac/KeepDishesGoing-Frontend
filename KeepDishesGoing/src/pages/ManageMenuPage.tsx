import Navbar from "../components/common/Navbar.tsx";
import Footer from "../components/common/Footer.tsx";
import {ArrowLeft, ClipboardList} from "lucide-react";
import {Link, useParams} from "react-router";
import {useRestaurantMenuOwner} from "../hooks/menu/owner/useRestaurantMenuOwner.ts";
import {useState} from "react";
import AddDishForm from "../components/dish/owner/AddDishForm.tsx";
import SchedulePublishForm from "../components/dish/owner/SchedulePublishForm.tsx";
import OwnerDishCard from "../components/dish/owner/OwnerDishCard.tsx";
import {mapDishDto} from "../model/dish.ts";

export default function OwnerMenuPage() {
    const {id: restaurantId} = useParams<{ id: string }>();
    const {data: menu, isLoading, isError, refetch} = useRestaurantMenuOwner(restaurantId!);
    const [selectedDishes, setSelectedDishes] = useState<string[]>([]);

    function toggleDishSelection(id: string) {
        setSelectedDishes((prev) =>
            prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
        );
    }

    if (isLoading)
        return (
            <div className="min-h-screen flex items-center justify-center text-muted-foreground">
                Loading menu...
            </div>
        );

    if (isError)
        return (
            <div className="min-h-screen flex items-center justify-center text-red-500">
                Failed to load menu.
            </div>
        );

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar/>
            <main className="flex-1 container mx-auto px-4 py-8 space-y-10">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <Link
                        to="/owner/dashboard"
                        className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                        <ArrowLeft className="h-4 w-4"/>
                        Back to Dashboard
                    </Link>

                    <h1 className="text-3xl font-serif font-bold flex items-center gap-2">
                        <ClipboardList className="h-6 w-6"/>
                        Manage Menu
                    </h1>
                </div>

                {/* Forms */}
                <AddDishForm restaurantId={restaurantId!} onSuccess={refetch}/>
                <SchedulePublishForm
                    restaurantId={restaurantId!}
                    selectedDishes={selectedDishes}
                    onClearSelection={() => setSelectedDishes([])}
                />

                {/* Dishes list */}
                <section className="py-12 flex-1">
                    <h2 className="text-2xl font-semibold mb-8 flex items-center gap-2">
                        Your Dishes
                    </h2>

                    {!menu?.dishes || Object.keys(menu.dishes).length === 0 ? (
                        <p className="text-muted-foreground text-center">
                            No dishes added yet.
                        </p>
                    ) : (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {Object.values(menu.dishes).map((rawDish: any) => {
                                const dish = mapDishDto(rawDish); // flatten id properly

                                return (
                                    <OwnerDishCard
                                        key={dish.id}
                                        dish={dish}
                                        restaurantId={restaurantId!}
                                        isSelected={selectedDishes.includes(dish.id)}
                                        onToggleSelect={toggleDishSelection}
                                    />
                                );
                            })}
                        </div>
                    )}
                </section>
            </main>
            <Footer/>
        </div>
    );
}
