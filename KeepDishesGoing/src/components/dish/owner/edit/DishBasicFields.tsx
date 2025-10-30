import { Utensils, DollarSign, Tag } from "lucide-react";
import type {FieldErrors, UseFormRegister} from "react-hook-form";
import type {DishFormData} from "../../../../pages/EditDishPage.tsx";

interface DishBasicFieldsProps {
    register: UseFormRegister<DishFormData>;
    errors: FieldErrors<DishFormData>;
}

/**
 * Basic dish input fields: name, category, price, and tags
 */
export default function DishBasicFields({ register, errors }: DishBasicFieldsProps) {
    return (
        <>
            {/* Name */}
            <div>
                <label className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                    <Utensils className="h-4 w-4" /> Name
                </label>
                <input
                    {...register("name", { required: "Name is required" })}
                    type="text"
                    className="w-full mt-1 p-2 border border-gray-300 rounded-md"
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
            </div>

            {/* Type (Category) - disabled as it cannot be changed */}
            <div>
                <label className="text-sm font-medium text-muted-foreground">Category</label>
                <select
                    {...register("type")}
                    className="w-full mt-1 p-2 border border-gray-300 rounded-md bg-gray-100 cursor-not-allowed"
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
                    {...register("price", {
                        required: "Price is required",
                        min: { value: 0, message: "Price must be positive" },
                    })}
                    type="number"
                    step="0.01"
                    min="0"
                    className="w-full mt-1 p-2 border border-gray-300 rounded-md"
                />
                {errors.price && <p className="text-red-500 text-sm mt-1">{errors.price.message}</p>}
            </div>

            {/* Tags - disabled as it cannot be changed */}
            <div>
                <label className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                    <Tag className="h-4 w-4" /> Tags
                </label>
                <select
                    {...register("tags")}
                    className="w-full mt-1 p-2 border border-gray-300 rounded-md bg-gray-100 cursor-not-allowed"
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
        </>
    );
}