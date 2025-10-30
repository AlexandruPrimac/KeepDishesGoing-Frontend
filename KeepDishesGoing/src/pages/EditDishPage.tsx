// pages/EditDishPage.tsx
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import { ArrowLeft } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useDish } from "../hooks/dish/owner/useDish.ts";
import { useEditDish } from "../hooks/dish/owner/useEditDish.ts";
import { useDishState } from "../hooks/dish/owner/useDishState.ts";
import LoadingState from "../components/common/LoadingState";
import ErrorState from "../components/common/ErrorState";
import EditDishForm from "../components/dish/owner/edit/EditDishForm.tsx";
import DishStateControls from "../components/dish/owner/edit/DishStateControls.tsx";

export type DishFormData = {
    name: string;
    type: string;
    tags: string;
    description: string;
    price: string;
    pictureUrl: string;
};

export default function EditDishPage() {
    const { id: restaurantId, dishId } = useParams<{ id: string; dishId: string }>();
    const navigate = useNavigate();

    // Fetch the dish data
    const { data: dish, isLoading, isError, refetch } = useDish(restaurantId!, dishId!);
    const { mutateAsync: editDish, isPending } = useEditDish();
    const { mutateAsync: changeDishState, isPending: isChangingState } = useDishState();

    const { register, handleSubmit, reset, formState: { errors } } = useForm<DishFormData>();

    // Prefill form when dish data arrives
    useEffect(() => {
        if (dish) {
            reset({
                name: dish.name ?? "",
                type: dish.type ?? "",
                tags: dish.tags ?? "",
                description: dish.description ?? "",
                price: dish.price?.toString() ?? "",
                pictureUrl: dish.pictureUrl ?? "",
            });
        }
    }, [dish, reset]);

    // Handle form submission
    async function onSubmit(data: DishFormData) {
        if (!restaurantId || !dishId) return;

        const payload = {
            name: data.name,
            description: data.description,
            price: parseFloat(data.price),
            pictureUrl: data.pictureUrl,
        };

        try {
            await editDish({ restaurantId, dishId, payload });
            toast.success("Dish updated successfully!");
            navigate(`/owner/menu/${restaurantId}`);
        } catch (err) {
            console.error("Failed to edit dish:", err);
            toast.error("Something went wrong while saving the dish.");
        }
    }

    // Handle dish state changes (publish, unpublish, out of stock)
    async function handleStateChange(action: "publish" | "unpublish" | "outOfStock") {
        try {
            await changeDishState({ restaurantId: restaurantId!, dishId: dishId!, action });
            await refetch();
            toast.success(`Dish ${action === "publish" ? "published" : action === "unpublish" ? "unpublished" : "marked as out of stock"} successfully!`);
        } catch (err) {
            console.error("Failed to change dish state:", err);
            toast.error("No more than 10 dishes published to the clients.");
        }
    }

    // Loading state
    if (isLoading) {
        return (
            <div className="min-h-screen flex flex-col">
                <Navbar />
                <LoadingState message="Loading dish details..." />
                <Footer />
            </div>
        );
    }

    // Error state
    if (isError || !dish) {
        return (
            <div className="min-h-screen flex flex-col">
                <Navbar />
                <ErrorState message="Failed to load dish data." />
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar />

            <main className="flex-1 container mx-auto px-4 py-8 space-y-8">
                {/* Header with back button */}
                <div className="flex items-center justify-between mb-8">
                    <Link
                        to={`/owner/menu/${restaurantId}`}
                        className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                        <ArrowLeft className="h-4 w-4" /> Back to Menu
                    </Link>
                    <h1 className="text-3xl font-serif font-bold">Edit Dish</h1>
                </div>

                {/* Edit dish form */}
                <EditDishForm
                    register={register}
                    errors={errors}
                    onSubmit={handleSubmit(onSubmit)}
                    isPending={isPending}
                />

                {/* Dish state controls */}
                <DishStateControls
                    currentState={dish.state}
                    isChangingState={isChangingState}
                    onStateChange={handleStateChange}
                />
            </main>

            <Footer />
        </div>
    );
}