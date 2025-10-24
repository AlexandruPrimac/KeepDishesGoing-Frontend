import Navbar from "../components/pageEssentials/Navbar.tsx";
import Footer from "../components/pageEssentials/Footer.tsx";
import {useMyRestaurant} from "../hooks/restaurant/useMyRestaurant.ts";
import {useRestaurantMenu} from "../hooks/menu/useRestaurantMenu.ts";
import {useUpdateOpeningHours} from "../hooks/restaurant/useUpdateOpeningHours.ts";
import {useManuallyOpenRestaurant} from "../hooks/restaurant/useManuallyOpenRestaurant.ts";
import {useManuallyCloseRestaurant} from "../hooks/restaurant/useManuallyCloseRestaurant.ts";
import {useEffect, useState} from "react";
import EmptyDashboard from "../components/restaurant/EmptyDashboard.tsx";
import CreateOrManageMenuButton from "../components/restaurant/CreateOrManageMenuButton.tsx";
import RestaurantOverview from "../components/restaurant/RestaurantOverview.tsx";
import ManualControls from "../components/restaurant/ManualControls.tsx";
import OpeningHoursForm from "../components/restaurant/OpeningHoursForm.tsx";
import {useCreateMenu} from "../hooks/menu/useCreateMenu.ts";
import {mapRestaurantDto} from "../model/restaurant.ts";

export default function OwnerDashboard() {
    const {data: restaurant, isLoading, isError, refetch: refetchRestaurant} = useMyRestaurant();
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<string | null>(null);
    const [hours, setHours] = useState<Record<string, string>>({});

    const {mutateAsync: updateHours, isPending: savingHours} = useUpdateOpeningHours();
    const {mutateAsync: openRestaurant, isPending: opening} = useManuallyOpenRestaurant();
    const {mutateAsync: closeRestaurant, isPending: closing} = useManuallyCloseRestaurant();
    const {mutateAsync: createMenu} = useCreateMenu();

    useEffect(() => {
        if (restaurant?.openingHours?.schedule) {
            setHours({...restaurant.openingHours.schedule});
        }
    }, [restaurant]);

    // MENU HANDLING
    const {data: menu, isLoading: menuLoading, isError: menuError, refetch} =
        useRestaurantMenu(restaurant?.id.id || "");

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

    async function handleSaveHours(e: React.FormEvent) {
        e.preventDefault();
        if (!restaurant) return;
        await updateHours({restaurantId: restaurant.id.id, schedule: hours});
        alert("✅ Opening hours updated!");
        await refetchRestaurant();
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

                    <CreateOrManageMenuButton
                        hasMenu={hasMenu}
                        restaurantId={restaurant.id.id}
                        loading={loading}
                        onCreate={handleCreateMenu}
                    />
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
                <OpeningHoursForm
                    hours={hours}
                    saving={savingHours}
                    onChange={(day, time) => setHours({...hours, [day]: time})}
                    onSave={handleSaveHours}
                />
            </main>
            <Footer/>
        </div>
    );
}
