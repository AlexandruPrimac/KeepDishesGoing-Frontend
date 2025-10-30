// components/restaurant/create/OpeningHoursSection.tsx
import { Calendar } from "lucide-react";
import type {UseFormRegister} from "react-hook-form";
import type {RestaurantFormData} from "../../../../pages/CreateRestaurantPage.tsx";

interface OpeningHoursSectionProps {
    register: UseFormRegister<RestaurantFormData>;
}

const daysOfWeek = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"] as const;

/**
 * Section for configuring restaurant opening hours for each day of the week
 */
export default function OpeningHoursSection({ register }: OpeningHoursSectionProps) {
    return (
        <div>
            <label className="flex items-center gap-2 text-sm font-medium mb-2">
                <Calendar className="h-4 w-4" />
                Opening Hours (e.g. 10:00-22:00)
            </label>
            {daysOfWeek.map((day) => (
                <div key={day} className="flex items-center justify-between mb-2">
                    <label className="capitalize w-28">{day}</label>
                    <input
                        {...register(day as keyof RestaurantFormData)}
                        placeholder="e.g. 10:00-22:00 or CLOSED"
                        className="w-full px-2 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                </div>
            ))}
        </div>
    );
}