import {useState} from "react";
import {DollarSign, FileText, Image, Plus, Tag, Utensils} from "lucide-react";
import {useCreateDish} from "../../../hooks/dish/owner/useCreateDish.ts";

interface AddDishFormProps {
    restaurantId: string;
    onSuccess: () => void;
}

export default function AddDishForm({restaurantId, onSuccess}: AddDishFormProps) {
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
            onSuccess();
        } catch (error) {
            console.error("Failed to add dish:", error);
        }
    }

    return (
        <section className="border border-border rounded-lg p-6 bg-white">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Plus className="h-5 w-5"/>
                Add a New Dish
            </h2>

            <form onSubmit={handleAddDish} className="grid md:grid-cols-2 gap-4 items-start">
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

                {/* Category */}
                <div>
                    <label className="text-sm font-medium text-muted-foreground">Category</label>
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

                {/* Tags */}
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
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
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
                        onChange={(e) => setFormData({...formData, pictureUrl: e.target.value})}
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
    );
}
