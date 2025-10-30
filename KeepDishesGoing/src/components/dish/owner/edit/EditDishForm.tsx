import { Save } from "lucide-react";

import DishBasicFields from "./DishBasicFields.tsx";
import DishDescriptionField from "./DishDescriptionField.tsx";
import DishPictureField from "./DishPictureField.tsx";
import type {FieldErrors, UseFormRegister} from "react-hook-form";
import type {DishFormData} from "../../../../pages/EditDishPage.tsx";

interface EditDishFormProps {
    register: UseFormRegister<DishFormData>;
    errors: FieldErrors<DishFormData>;
    onSubmit: (e: React.FormEvent) => void;
    isPending: boolean;
}

/**
 * Form for editing dish details including name, price, description, and picture
 */
export default function EditDishForm({ register, errors, onSubmit, isPending }: EditDishFormProps) {
    return (
        <form
            onSubmit={onSubmit}
            className="grid md:grid-cols-2 gap-4 items-start bg-white border border-border rounded-lg p-6"
        >
            {/* Basic fields: name, type, price, tags */}
            <DishBasicFields register={register} errors={errors} />

            {/* Description field */}
            <DishDescriptionField register={register} errors={errors} />

            {/* Picture URL field */}
            <DishPictureField register={register} errors={errors} />

            {/* Save button */}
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
    );
}