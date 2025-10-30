import Navbar from "../components/common/Navbar.tsx";
import Footer from "../components/common/Footer.tsx";
import {useState} from "react";
import {Link} from "react-router";
import {ListChecks} from "lucide-react";
import {useMyRestaurant} from "../hooks/restaurant/owner/useMyRestaurant.ts";
import {useRestaurantMenuOwner} from "../hooks/menu/owner/useRestaurantMenuOwner.ts";
import {useManuallyOpenRestaurant} from "../hooks/restaurant/owner/useManuallyOpenRestaurant.ts";
import {useManuallyCloseRestaurant} from "../hooks/restaurant/owner/useManuallyCloseRestaurant.ts";
import {useCreateMenu} from "../hooks/menu/owner/useCreateMenu.ts";
import {mapRestaurantDto} from "../model/restaurant.ts";

import EmptyDashboard from "../components/restaurant/owner/dashboard/EmptyDashboard.tsx";
import CreateOrManageMenuButton from "../components/restaurant/owner/dashboard/CreateOrManageMenuButton.tsx";
import ManualControls from "../components/restaurant/owner/dashboard/ManualControls.tsx";
import OpeningHoursCard from "../components/restaurant/owner/dashboard/OpeningHoursCard.tsx";
import RestaurantOverview from "../components/restaurant/owner/dashboard/RestaurantOverview.tsx";

/**
 * OwnerDashboard
 * The main dashboard page for restaurant owners.
 * Displays restaurant details, menu management, manual controls, and links to orders.
 */
export default function OwnerDashboard() {
    // Fetch the current owner's restaurant data
    const {
        data: restaurant,
        isLoading,
        isError,
        refetch: refetchRestaurant,
    } = useMyRestaurant();

    // State for menu creation status messages
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<string | null>(null);

    // Mutations for manually opening/closing restaurant
    const {mutateAsync: openRestaurant, isPending: opening} = useManuallyOpenRestaurant();
    const {mutateAsync: closeRestaurant, isPending: closing} = useManuallyCloseRestaurant();

    // Mutation for creating a new menu
    const {mutateAsync: createMenu} = useCreateMenu();

    // Fetch the restaurant's menu for the owner
    const {
        data: menu,
        isLoading: menuLoading,
        isError: menuError,
        refetch,
    } = useRestaurantMenuOwner(restaurant?.id.id || "");

    /**
     * Handles menu creation for the restaurant.
     * Shows success or failure messages based on mutation result.
     */
    async function handleCreateMenu() {
        if (!restaurant) return;
        try {
            setLoading(true);
            setMessage(null);
            await createMenu(restaurant.id.id);
            setMessage("Menu created successfully!");
            await refetch();
        } catch {
            setMessage("Failed to create menu. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    /**
     * Handles manual restaurant open/close actions.
     * Calls the appropriate mutation and refreshes restaurant data.
     */
    async function handleManual(action: "open" | "close") {
        if (!restaurant) return;
        const fn = action === "open" ? openRestaurant : closeRestaurant;
        await fn(restaurant.id.id);
        alert(`Restaurant ${action}ed successfully.`); // Will later be replaced with toast
        await refetchRestaurant();
    }

    // Loading state for restaurant or menu data
    if (isLoading || menuLoading)
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <p className="text-muted-foreground">Loading your restaurant...</p>
            </div>
        );

    // Error state if restaurant or menu data fails to load
    if (isError || menuError)
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <p className="text-red-500">
                    Failed to load your restaurant or menu. Please try again later.
                </p>
            </div>
        );

    // Empty state if no restaurant exists yet
    if (!restaurant) return <EmptyDashboard/>;

    const hasMenu = !!menu;

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar/>

            <main className="flex-1 container mx-auto px-4 py-8">
                {/* Header with title and main actions */}
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-4xl font-serif font-bold mb-1">Restaurant Dashboard</h1>
                        <p className="text-muted-foreground">Manage your restaurant and menu</p>
                    </div>

                    {/* Action buttons: View Orders + Create/Manage Menu */}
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

                {/* Feedback message after menu actions */}
                {message && (
                    <div className="text-center text-sm font-medium text-muted-foreground mb-6">
                        {message}
                    </div>
                )}

                {/* Overview, manual open/close, and opening hours */}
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
