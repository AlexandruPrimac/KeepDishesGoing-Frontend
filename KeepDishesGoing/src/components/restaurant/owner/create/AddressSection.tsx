// components/restaurant/create/AddressSection.tsx
import { MapPin } from "lucide-react";
import type {FieldErrors, UseFormRegister} from "react-hook-form";
import type {RestaurantFormData} from "../../../../pages/CreateRestaurantPage.tsx";


interface AddressSectionProps {
    register: UseFormRegister<RestaurantFormData>;
    errors: FieldErrors<RestaurantFormData>;
}

/**
 * Section for restaurant address input fields
 */
export default function AddressSection({ register, errors }: AddressSectionProps) {
    return (
        <div>
            <label className="flex items-center gap-2 text-sm font-medium mb-2">
                <MapPin className="h-4 w-4" />
                Address
            </label>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="flex items-center gap-2 text-sm font-medium mb-2">Street</label>
                    <input
                        {...register("street", { required: "Street is required" })}
                        className="w-full px-2 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                    {errors.street && <p className="text-red-500 text-sm mt-1">{errors.street.message}</p>}
                </div>
                <div>
                    <label className="flex items-center gap-2 text-sm font-medium mb-2">Number</label>
                    <input
                        {...register("number", { required: "Number is required" })}
                        className="w-full px-2 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                    {errors.number && <p className="text-red-500 text-sm mt-1">{errors.number.message}</p>}
                </div>
                <div>
                    <label className="flex items-center gap-2 text-sm font-medium mb-2">Postal Code</label>
                    <input
                        {...register("postalCode", { required: "Postal code is required" })}
                        className="w-full px-2 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                    {errors.postalCode && <p className="text-red-500 text-sm mt-1">{errors.postalCode.message}</p>}
                </div>
                <div>
                    <label className="flex items-center gap-2 text-sm font-medium mb-2">City</label>
                    <input
                        {...register("city", { required: "City is required" })}
                        className="w-full px-2 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                    {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city.message}</p>}
                </div>
            </div>
        </div>
    );
}