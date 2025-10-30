import { Clock } from "lucide-react";

interface OpeningHoursCardProps {
    openingHours?: any; // can be object or string
}

export default function OpeningHoursCard({ openingHours }: OpeningHoursCardProps) {
    if (!openingHours) {
        return (
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                <h2 className="text-xl font-semibold mb-3 flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" />
                    Opening Hours
                </h2>
                <p className="text-sm text-muted-foreground">
                    No opening hours configured yet.
                </p>
            </div>
        );
    }

    // --- Normalize data ---
    let schedule: Record<string, string> = {};

    try {
        // If backend sends stringified JSON, parse it
        const parsed =
            typeof openingHours === "string"
                ? JSON.parse(openingHours)
                : openingHours;

        // Extract nested "schedule" if present
        if (parsed && parsed.schedule) {
            schedule = parsed.schedule;
        }
    } catch (err) {
        console.warn("⚠️ Failed to parse openingHours:", openingHours);
    }

    const dayOrder = [
        "MONDAY",
        "TUESDAY",
        "WEDNESDAY",
        "THURSDAY",
        "FRIDAY",
        "SATURDAY",
        "SUNDAY",
    ];

    return (
        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                Opening Hours
            </h2>

            {Object.keys(schedule).length === 0 ? (
                <p className="text-sm text-muted-foreground">
                    Invalid opening hours format.
                </p>
            ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-2 text-sm">
                    {dayOrder.map((day) => (
                        <div
                            key={day}
                            className="flex justify-between pr-4 text-gray-700 capitalize"
                        >
                            <span className="font-medium">{day.toLowerCase()}</span>
                            <span className="text-gray-600">{schedule[day] || "—"}</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
