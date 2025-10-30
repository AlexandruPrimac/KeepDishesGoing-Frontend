// components/restaurant/create/BasicInfoSection.tsx
import { ChefHat, Mail, ImageIcon } from "lucide-react";
import type {FieldErrors, UseFormRegister} from "react-hook-form";
import type {RestaurantFormData} from "../../../../pages/CreateRestaurantPage.tsx";
import FormField from "./FormField.tsx";



interface BasicInfoSectionProps {
    register: UseFormRegister<RestaurantFormData>;
    errors: FieldErrors<RestaurantFormData>;
}

/**
 * Section for basic restaurant information (name, email, picture)
 */
export default function BasicInfoSection({ register, errors }: BasicInfoSectionProps) {
    return (
        <>
            {/* Restaurant Name */}
            <FormField
                label="Restaurant Name"
                icon={<ChefHat className="h-4 w-4" />}
                error={errors.name?.message}
            >
                <input
                    {...register("name", { required: "Name is required" })}
                    type="text"
                    placeholder="La Bella Cucina"
                    className="w-full px-4 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                />
            </FormField>

            {/* Contact Email */}
            <FormField
                label="Contact Email"
                icon={<Mail className="h-4 w-4" />}
                error={errors.contactEmail?.message}
            >
                <input
                    {...register("contactEmail", {
                        required: "Email is required",
                        pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: "Invalid email address",
                        },
                    })}
                    type="email"
                    placeholder="contact@labellacucina.com"
                    className="w-full px-4 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                />
            </FormField>

            {/* Picture URL */}
            <FormField
                label="Picture URL"
                icon={<ImageIcon className="h-4 w-4" />}
                error={errors.pictureUrl?.message}
            >
                <input
                    {...register("pictureUrl", {
                        required: "Picture URL is required",
                        pattern: {
                            value: /^https?:\/\/.+/,
                            message: "Must be a valid URL",
                        },
                    })}
                    type="url"
                    placeholder="https://example.com/restaurant.jpg"
                    className="w-full px-4 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                />
            </FormField>
        </>
    );
}