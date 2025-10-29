import Navbar from "../components/common/Navbar.tsx";
import Footer from "../components/common/Footer.tsx";
import {useMyRestaurant} from "../hooks/restaurant/useMyRestaurant.ts";
import {useRestaurantMenuOwner} from "../hooks/menu/useRestaurantMenuOwner.ts";
import {useManuallyOpenRestaurant} from "../hooks/restaurant/useManuallyOpenRestaurant.ts";
import {useManuallyCloseRestaurant} from "../hooks/restaurant/useManuallyCloseRestaurant.ts";
import {useState} from "react";
import EmptyDashboard from "../components/restaurant/EmptyDashboard.tsx";
import CreateOrManageMenuButton from "../components/restaurant/CreateOrManageMenuButton.tsx";
import RestaurantOverview from "../components/restaurant/RestaurantOverview.tsx";
import ManualControls from "../components/restaurant/ManualControls.tsx";
import {useCreateMenu} from "../hooks/menu/useCreateMenu.ts";
import {mapRestaurantDto} from "../model/restaurant.ts";
import OpeningHoursCard from "../components/restaurant/OpeningHoursCard.tsx";
import {ListChecks} from "lucide-react";
import {Link} from "react-router";

export default function OwnerDashboard() {
    const {data: restaurant, isLoading, isError, refetch: refetchRestaurant} = useMyRestaurant();
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<string | null>(null);

    const {mutateAsync: openRestaurant, isPending: opening} = useManuallyOpenRestaurant();
    const {mutateAsync: closeRestaurant, isPending: closing} = useManuallyCloseRestaurant();
    const {mutateAsync: createMenu} = useCreateMenu();


    // MENU HANDLING
    const {data: menu, isLoading: menuLoading, isError: menuError, refetch} =
        useRestaurantMenuOwner(restaurant?.id.id || "");

    async function handleCreateMenu() {
        if (!restaurant) return;
        try {
            setLoading(true);
            setMessage(null);
            await createMenu(restaurant.id.id);
            setMessage("✅ Menu created successfully!");
            await refetch();
        } catch {
            setMessage("❌ Failed to create menu. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    async function handleManual(action: "open" | "close") {
        if (!restaurant) return;
        const fn = action === "open" ? openRestaurant : closeRestaurant;
        await fn(restaurant.id.id);
        alert(`✅ Restaurant ${action}ed successfully.`);
        await refetchRestaurant();
    }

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

    if (!restaurant) return <EmptyDashboard/>;

    const hasMenu = !!menu;

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar/>
            <main className="flex-1 container mx-auto px-4 py-8">
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-4xl font-serif font-bold mb-1">Restaurant Dashboard</h1>
                        <p className="text-muted-foreground">Manage your restaurant and menu</p>
                    </div>
                    {/* Action buttons grouped together */}
                    <div className="flex items-center gap-3">
                        <Link
                            to={`/owner/orders/${restaurant.id.id}`}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-input bg-background hover:bg-accent hover:text-accent-foreground transition-colors"
                        >
                            <ListChecks className="h-4 w-4"/>
                            View Orders
                        </Link>

                        <CreateOrManageMenuButton
                            hasMenu={hasMenu}
                            restaurantId={restaurant.id.id}
                            loading={loading}
                            onCreate={handleCreateMenu}
                        />
                    </div>
                </div>

                {message && (
                    <div className="text-center text-sm font-medium text-muted-foreground mb-6">
                        {message}
                    </div>
                )}

                <RestaurantOverview restaurant={mapRestaurantDto(restaurant)}/>
                <ManualControls
                    opening={opening}
                    closing={closing}
                    onOpen={() => handleManual("open")}
                    onClose={() => handleManual("close")}
                />
                <div className="mt-8">
                    <OpeningHoursCard openingHours={restaurant.openingHours}/>
                </div>
            </main>
            <Footer/>
        </div>
    );
}
