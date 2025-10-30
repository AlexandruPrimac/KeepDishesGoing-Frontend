import type {ReactNode} from "react";

interface FormFieldProps {
    label: string;
    icon: ReactNode;
    error?: string;
    children: ReactNode;
}

/**
 * Reusable form field wrapper with label, icon, and error display
 */
export default function FormField({ label, icon, error, children }: FormFieldProps) {
    return (
        <div>
            <label className="flex items-center gap-2 text-sm font-medium mb-2">
                {icon}
                {label}
            </label>
            {children}
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>
    );
}