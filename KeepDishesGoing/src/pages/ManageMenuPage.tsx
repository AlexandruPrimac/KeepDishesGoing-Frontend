import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {ArrowLeft, ClipboardList, DollarSign, FileText, Image, Plus, Tag, Utensils,} from "lucide-react";
import {Link, useParams} from "react-router";
import {useRestaurantMenu} from "../hooks/useRestaurantMenu.ts";
import {useState} from "react";
import {useCreateDish} from "../hooks/useCreateDish.ts";

export default function OwnerMenuPage() {
    const {id: restaurantId} = useParams<{ id: string }>();
    const {data: menu, isLoading, isError, refetch} = useRestaurantMenu(restaurantId!);
    const {mutateAsync: createDish, isPending} = useCreateDish();

    const [formData, setFormData] = useState({
        name: "",
        type: "MAIN",
        tags: "",
        description: "",
        price: "",
        pictureUrl: "",
    });

    async function handleAddDish(e: React.FormEvent) {
        e.preventDefault();
        if (!restaurantId) return;

        const dishData = {
            name: formData.name,
            type: formData.type,
            tags: formData.tags,
            description: formData.description,
            price: parseFloat(formData.price),
            pictureUrl: formData.pictureUrl,
        };

        try {
            await createDish({restaurantId, dishData});
            setFormData({
                name: "",
                type: "MAIN",
                tags: "",
                description: "",
                price: "",
                pictureUrl: "",
            });
            await refetch(); // refresh menu
        } catch (error) {
            console.error("Failed to add dish:", error);
        }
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
                    <div className="flex items-center gap-2">
                        <Link
                            to="/owner/dashboard"
                            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                        >
                            <ArrowLeft className="h-4 w-4"/>
                            Back to Dashboard
                        </Link>
                    </div>
                    <h1 className="text-3xl font-serif font-bold flex items-center gap-2">
                        <ClipboardList className="h-6 w-6"/>
                        Manage Menu
                    </h1>
                </div>

                {/* Add Dish Form */}
                <section className="border border-border rounded-lg p-6 bg-white">
                    <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                        <Plus className="h-5 w-5"/>
                        Add a New Dish
                    </h2>

                    <form
                        onSubmit={handleAddDish}
                        className="grid md:grid-cols-2 gap-4 items-start"
                    >
                        {/* Name */}
                        <div>
                            <label className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                                <Utensils className="h-4 w-4"/> Name
                            </label>
                            <input
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                                required
                                className="w-full mt-1 p-2 border border-gray-300 rounded-md"
                            />
                        </div>

                        {/* Type */}
                        <div>
                            <label className="text-sm font-medium text-muted-foreground">
                                Category
                            </label>
                            <select
                                value={formData.type}
                                onChange={(e) => setFormData({...formData, type: e.target.value})}
                                className="w-full mt-1 p-2 border border-gray-300 rounded-md"
                            >
                                <option value="STARTER">Starter</option>
                                <option value="MAIN">Main</option>
                                <option value="DESSERT">Dessert</option>
                            </select>
                        </div>

                        {/* Price */}
                        <div>
                            <label className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                                <DollarSign className="h-4 w-4"/> Price (€)
                            </label>
                            <input
                                type="number"
                                step="0.01"
                                min="0"
                                value={formData.price}
                                onChange={(e) => setFormData({...formData, price: e.target.value})}
                                required
                                className="w-full mt-1 p-2 border border-gray-300 rounded-md"
                            />
                        </div>

                        {/* Tags - Updated to dropdown */}
                        <div>
                            <label className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                                <Tag className="h-4 w-4"/> Tags
                            </label>
                            <select
                                value={formData.tags}
                                onChange={(e) => setFormData({...formData, tags: e.target.value})}
                                className="w-full mt-1 p-2 border border-gray-300 rounded-md"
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
                                <FileText className="h-4 w-4"/> Description
                            </label>
                            <textarea
                                value={formData.description}
                                onChange={(e) =>
                                    setFormData({...formData, description: e.target.value})
                                }
                                className="w-full mt-1 p-2 border border-gray-300 rounded-md"
                                rows={3}
                                placeholder="Short description of the dish..."
                            />
                        </div>

                        {/* Picture */}
                        <div className="md:col-span-2">
                            <label className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                                <Image className="h-4 w-4"/> Picture URL
                            </label>
                            <input
                                type="text"
                                value={formData.pictureUrl}
                                onChange={(e) =>
                                    setFormData({...formData, pictureUrl: e.target.value})
                                }
                                className="w-full mt-1 p-2 border border-gray-300 rounded-md"
                                placeholder="https://example.com/dish.jpg"
                            />
                        </div>

                        <div className="md:col-span-2 flex justify-end">
                            <button
                                type="submit"
                                disabled={isPending}
                                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2 rounded-md font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
                            >
                                <Plus className="h-4 w-4"/>
                                {isPending ? "Adding..." : "Add Dish"}
                            </button>
                        </div>
                    </form>
                </section>

                {/* Menu Dishes List */}
                <section className="py-12 flex-1">
                    <div className="container mx-auto px-4">
                        <h2 className="text-2xl font-semibold mb-8 flex items-center gap-2">
                            Your Dishes
                        </h2>

                        {!menu?.dishes || Object.keys(menu.dishes).length === 0 ? (
                            <p className="text-muted-foreground text-center">No dishes added yet.</p>
                        ) : (
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {Object.values(menu.dishes).map((dish: any) => (
                                    <Link
                                        to={`/owner/restaurants/${restaurantId}/dishes/${dish.id.id}/edit`}
                                        key={dish.id.id}
                                        className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow cursor-pointer block"
                                    >
                                        {/* Dish Image */}
                                        <div className="h-48 bg-muted relative">
                                            <img
                                                src={dish.pictureUrl || "/placeholder.png"}
                                                alt={dish.name}
                                                className="w-full h-full object-cover"
                                            />

                                            {/* Optional status badge */}
                                            {dish.state && (
                                                <span
                                                    className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-medium ${
                                                        dish.state === "PUBLISHED"
                                                            ? "bg-green-500 text-white"
                                                            : dish.state === "OUT_OF_STOCK"
                                                                ? "bg-red-500 text-white"
                                                                : "bg-gray-400 text-white"
                                                    }`}
                                                >
                                                        {dish.state.replace("_", " ")}
                                                </span>
                                            )}
                                        </div>

                                        {/* Dish Info */}
                                        <div className="p-6 space-y-3">
                                            <div className="flex items-start justify-between">
                                                <h3 className="text-xl font-semibold">{dish.name}</h3>
                                                <span className="text-sm font-medium text-muted-foreground">
                                                    €{dish.price.toFixed(2)}
                                                </span>
                                            </div>

                                            <p className="text-sm text-muted-foreground line-clamp-2">
                                                {dish.description || "No description provided."}
                                            </p>

                                            <p className="text-sm text-muted-foreground flex items-center gap-1">
                                                <Utensils className="h-4 w-4"/>
                                                <span>
                                                    {dish.type}
                                                    {dish.tags ? ` • ${dish.tags}` : ""}
                                                </span>
                                            </p>

                                        </div>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>
                </section>
            </main>

            <Footer/>
        </div>
    );
}
