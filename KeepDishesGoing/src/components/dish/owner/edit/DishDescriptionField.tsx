import { FileText } from "lucide-react";
import type {FieldErrors, UseFormRegister} from "react-hook-form";
import type {DishFormData} from "../../../../pages/EditDishPage.tsx";


interface DishDescriptionFieldProps {
    register: UseFormRegister<DishFormData>;
    errors: FieldErrors<DishFormData>;
}

/**
 * Textarea field for dish description
 */
export default function DishDescriptionField({ register, errors }: DishDescriptionFieldProps) {
    return (
        <div className="md:col-span-2">
            <label className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                <FileText className="h-4 w-4" /> Description
            </label>
            <textarea
                {...register("description", { required: "Description is required" })}
                className="w-full mt-1 p-2 border border-gray-300 rounded-md"
                rows={3}
            />
            {errors.description && (
                <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>
            )}
        </div>
    );
}