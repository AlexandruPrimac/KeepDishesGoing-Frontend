import { Image } from "lucide-react";
import type {FieldErrors, UseFormRegister} from "react-hook-form";
import type {DishFormData} from "../../../../pages/EditDishPage.tsx";


interface DishPictureFieldProps {
    register: UseFormRegister<DishFormData>;
    errors: FieldErrors<DishFormData>;
}

/**
 * Input field for dish picture URL
 */
export default function DishPictureField({ register, errors }: DishPictureFieldProps) {
    return (
        <div className="md:col-span-2">
            <label className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                <Image className="h-4 w-4" /> Picture URL
            </label>
            <input
                {...register("pictureUrl", {
                    required: "Picture URL is required",
                    pattern: {
                        value: /^https?:\/\/.+/,
                        message: "Must be a valid URL",
                    },
                })}
                type="text"
                className="w-full mt-1 p-2 border border-gray-300 rounded-md"
            />
            {errors.pictureUrl && (
                <p className="text-red-500 text-sm mt-1">{errors.pictureUrl.message}</p>
            )}
        </div>
    );
}