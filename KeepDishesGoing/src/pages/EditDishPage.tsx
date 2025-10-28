import Navbar from "../components/common/Navbar.tsx";
import Footer from "../components/common/Footer.tsx";
import {
    AlertTriangle,
    ArrowLeft,
    CheckCircle,
    DollarSign,
    FileText,
    Image,
    Save,
    Tag,
    Utensils,
    XCircle,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDish } from "../hooks/dish/useDish.ts";
import { useEditDish } from "../hooks/dish/useEditDish.ts";
import { useDishState } from "../hooks/dish/useDishState.ts";

export default function EditDishPage() {
    const { id: restaurantId, dishId } = useParams<{ id: string; dishId: string }>();
    const navigate = useNavigate();

    // fetch the dish data
    const { data: dish, isLoading, isError, refetch } = useDish(restaurantId!, dishId!);
    const { mutateAsync: editDish, isPending } = useEditDish();

    // dish state mutation
    const { mutateAsync: changeDishState, isPending: isChangingState } = useDishState();

    const [formData, setFormData] = useState({
        name: "",
        type: "",
        tags: "",
        description: "",
        price: "",
        pictureUrl: "",
    });

    // prefill form when data arrives
    useEffect(() => {
        if (dish) {
            setFormData({
                name: dish.name ?? "",
                type: dish.type ?? "",
                tags: dish.tags ?? "",
                description: dish.description ?? "",
                price: dish.price?.toString() ?? "",
                pictureUrl: dish.pictureUrl ?? "",
            });
        }
    }, [dish]);

    async function handleSave(e: React.FormEvent) {
        e.preventDefault();
        if (!restaurantId || !dishId) return;

        const payload = {
            name: formData.name,
            description: formData.description,
            price: parseFloat(formData.price),
            pictureUrl: formData.pictureUrl,
        };

        try {
            await editDish({ restaurantId, dishId, payload });
            navigate(`/owner/menu/${restaurantId}`);
        } catch (err) {
            console.error("Failed to edit dish:", err);
            alert("Something went wrong while saving the dish.");
        }
    }

    async function handleStateChange(action: "publish" | "unpublish" | "outOfStock") {
        try {
            await changeDishState({ restaurantId: restaurantId!, dishId: dishId!, action });
            await refetch(); // ✅ refresh UI instantly
        } catch (err) {
            console.error("Failed to change dish state:", err);
        }
    }

    if (isLoading)
        return (
            <div className="min-h-screen flex items-center justify-center text-muted-foreground">
                Loading dish details...
            </div>
        );

    if (isError)
        return (
            <div className="min-h-screen flex items-center justify-center text-red-500">
                Failed to load dish data.
            </div>
        );

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar />

            <main className="flex-1 container mx-auto px-4 py-8 space-y-8">
                <div className="flex items-center justify-between mb-8">
                    <Link
                        to={`/owner/menu/${restaurantId}`}
                        className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                        <ArrowLeft className="h-4 w-4" /> Back to Menu
                    </Link>
                    <h1 className="text-3xl font-serif font-bold">Edit Dish</h1>
                </div>

                <form
                    onSubmit={handleSave}
                    className="grid md:grid-cols-2 gap-4 items-start bg-white border border-border rounded-lg p-6"
                >
                    {/* Name */}
                    <div>
                        <label className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                            <Utensils className="h-4 w-4" /> Name
                        </label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full mt-1 p-2 border border-gray-300 rounded-md"
                        />
                    </div>

                    {/* Type */}
                    <div>
                        <label className="text-sm font-medium text-muted-foreground">Category</label>
                        <select
                            value={formData.type}
                            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                            className="w-full mt-1 p-2 border border-gray-300 rounded-md"
                            disabled
                        >
                            <option value="STARTER">Starter</option>
                            <option value="MAIN">Main</option>
                            <option value="DESSERT">Dessert</option>
                        </select>
                    </div>

                    {/* Price */}
                    <div>
                        <label className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                            <DollarSign className="h-4 w-4" /> Price (€)
                        </label>
                        <input
                            type="number"
                            step="0.01"
                            min="0"
                            value={formData.price}
                            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                            className="w-full mt-1 p-2 border border-gray-300 rounded-md"
                        />
                    </div>

                    {/* Tags */}
                    <div>
                        <label className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                            <Tag className="h-4 w-4" /> Tags
                        </label>
                        <select
                            value={formData.tags}
                            onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                            className="w-full mt-1 p-2 border border-gray-300 rounded-md"
                            disabled
                        >
                            <option value="">Select a tag</option>
                            <option value="VEGAN">Vegan</option>
                            <option value="LACTOSE_FREE">Lactose Free</option>
                            <option value="GLUTEN_FREE">Gluten Free</option>
                            <option value="VEGETARIAN">Vegetarian</option>
                            <option value="NUT_FREE">Nut Free</option>
                        </select>
                    </div>

                    {/* Description */}
                    <div className="md:col-span-2">
                        <label className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                            <FileText className="h-4 w-4" /> Description
                        </label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            className="w-full mt-1 p-2 border border-gray-300 rounded-md"
                            rows={3}
                        />
                    </div>

                    {/* Picture URL */}
                    <div className="md:col-span-2">
                        <label className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                            <Image className="h-4 w-4" /> Picture URL
                        </label>
                        <input
                            type="text"
                            value={formData.pictureUrl}
                            onChange={(e) => setFormData({ ...formData, pictureUrl: e.target.value })}
                            className="w-full mt-1 p-2 border border-gray-300 rounded-md"
                        />
                    </div>

                    {/* Save Button */}
                    <div className="md:col-span-2 flex justify-end">
                        <button
                            type="submit"
                            disabled={isPending}
                            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2 rounded-md font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
                        >
                            <Save className="h-4 w-4" />
                            {isPending ? "Saving..." : "Save Changes"}
                        </button>
                    </div>
                </form>

                {/* --- Dish state controls (same style, now updates instantly) --- */}
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => handleStateChange("publish")}
                        disabled={isChangingState || dish?.state === "PUBLISHED"}
                        className={`px-4 py-2 rounded-md font-medium flex items-center gap-2 transition-colors ${
                            dish?.state === "PUBLISHED"
                                ? "bg-green-600 text-white"
                                : "bg-gray-200 hover:bg-green-500 hover:text-white"
                        }`}
                    >
                        <CheckCircle className="h-4 w-4" />
                        {isChangingState && dish?.state !== "PUBLISHED"
                            ? "Publishing..."
                            : "Published"}
                    </button>

                    <button
                        onClick={() => handleStateChange("unpublish")}
                        disabled={isChangingState || dish?.state === "UNPUBLISHED"}
                        className={`px-4 py-2 rounded-md font-medium flex items-center gap-2 transition-colors ${
                            dish?.state === "UNPUBLISHED"
                                ? "bg-blue-600 text-white"
                                : "bg-gray-200 hover:bg-blue-500 hover:text-white"
                        }`}
                    >
                        <XCircle className="h-4 w-4" />
                        {isChangingState && dish?.state !== "UNPUBLISHED"
                            ? "Unpublishing..."
                            : "Unpublished"}
                    </button>

                    <button
                        onClick={() => handleStateChange("outOfStock")}
                        disabled={isChangingState || dish?.state === "OUT_OF_STOCK"}
                        className={`px-4 py-2 rounded-md font-medium flex items-center gap-2 transition-colors ${
                            dish?.state === "OUT_OF_STOCK"
                                ? "bg-yellow-500 text-white"
                                : "bg-gray-200 hover:bg-yellow-400 hover:text-white"
                        }`}
                    >
                        <AlertTriangle className="h-4 w-4" />
                        {isChangingState && dish?.state !== "OUT_OF_STOCK"
                            ? "Updating..."
                            : "Out of Stock"}
                    </button>
                </div>
            </main>

            <Footer />
        </div>
    );
}
