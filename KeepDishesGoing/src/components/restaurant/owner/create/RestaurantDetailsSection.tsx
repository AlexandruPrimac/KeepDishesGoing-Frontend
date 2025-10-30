// components/restaurant/create/RestaurantDetailsSection.tsx
import { Utensils, Clock } from "lucide-react";
import { cuisineTypes } from "../../../../model/restaurant.ts";
import FormField from "./FormField.tsx";
import type {FieldErrors, UseFormRegister} from "react-hook-form";
import type {RestaurantFormData} from "../../../../pages/CreateRestaurantPage.tsx";

interface RestaurantDetailsSectionProps {
    register: UseFormRegister<RestaurantFormData>;
    errors: FieldErrors<RestaurantFormData>;
}

/**
 * Section for restaurant details (cuisine type, price category, preparation time)
 */
export default function RestaurantDetailsSection({ register, errors }: RestaurantDetailsSectionProps) {
    return (
        <>
            {/* Cuisine Type */}
            <FormField
                label="Cuisine Type"
                icon={<Utensils className="h-4 w-4" />}
                error={errors.cuisineType?.message}
            >
                <select
                    {...register("cuisineType", { required: "Cuisine type is required" })}
                    className="w-full px-4 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                >
                    <option value="">Select cuisine type</option>
                    {cuisineTypes
                        .filter((type) => type !== "All Cuisines") // Exclude "All Cuisines" from creation form
                        .map((type) => (
                            <option key={type} value={type}>
                                {type}
                            </option>
                        ))}
                </select>
            </FormField>

            {/* Price Category */}
            <FormField
                label="Price Category"
                icon={<span className="text-lg">€</span>}
                error={errors.priceCategory?.message}
            >
                <select
                    {...register("priceCategory", { required: "Price category is required" })}
                    className="w-full px-4 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                >
                    <option value="">Select price category</option>
                    <option value="CHEAP">€ - Cheap</option>
                    <option value="REGULAR">€€ - Regular</option>
                    <option value="Expensive">€€€ - Expensive</option>
                    <option value="Premium">€€€€ - Premium</option>
                </select>
            </FormField>

            {/* Preparation Time */}
            <FormField
                label="Default Preparation Time (minutes)"
                icon={<Clock className="h-4 w-4" />}
                error={errors.preparationMinutes?.message}
            >
                <input
                    {...register("preparationMinutes", {
                        required: "Preparation time is required",
                        valueAsNumber: true,
                        min: { value: 1, message: "Must be at least 1 minute" },
                    })}
                    type="number"
                    placeholder="30"
                    className="w-full px-2 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                />
            </FormField>
        </>
    );
}