import {Calendar} from "lucide-react";
import {useState} from "react";
import {useSchedulePublish} from "../../../hooks/dish/owner/useScheduleDishState.ts";

interface SchedulePublishFormProps {
    restaurantId: string;
    selectedDishes: string[];
    onClearSelection: () => void;
}

export default function SchedulePublishForm({
                                                restaurantId,
                                                selectedDishes,
                                                onClearSelection,
                                            }: SchedulePublishFormProps) {
    const {mutateAsync: schedulePublish, isPending: isScheduling} = useSchedulePublish();
    const [actionType, setActionType] = useState<"PUBLISH" | "UNPUBLISH">("PUBLISH");
    const [runAt, setRunAt] = useState("");

    async function handleSchedule(e: React.FormEvent) {
        e.preventDefault();
        if (!restaurantId || selectedDishes.length === 0 || !runAt) {
            alert("Please select at least one dish and a schedule time.");
            return;
        }

        const schedule = {
            runAt: new Date(runAt).toISOString(),
            actions: selectedDishes.map((id) => ({dishId: id, type: actionType})),
        };

        try {
            await schedulePublish({restaurantId, schedule});
            alert(
                `Scheduled ${selectedDishes.length} dish(es) for ${actionType} at ${runAt}`
            );
            onClearSelection();
            setRunAt("");
        } catch (err) {
            console.error("Failed to schedule publish:", err);
            alert("Something went wrong while scheduling.");
        }
    }

    return (
        <section className="border border-border rounded-lg p-6 bg-white">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Calendar className="h-5 w-5"/>
                Schedule Publish / Unpublish
            </h2>

            <form onSubmit={handleSchedule} className="space-y-4">
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1">
                        <label className="text-sm font-medium text-muted-foreground">Action</label>
                        <select
                            value={actionType}
                            onChange={(e) =>
                                setActionType(e.target.value as "PUBLISH" | "UNPUBLISH")
                            }
                            className="w-full mt-1 p-2 border border-gray-300 rounded-md"
                        >
                            <option value="PUBLISH">Publish</option>
                            <option value="UNPUBLISH">Unpublish</option>
                        </select>
                    </div>

                    <div className="flex-1">
                        <label className="text-sm font-medium text-muted-foreground">
                            Schedule Time
                        </label>
                        <input
                            type="datetime-local"
                            value={runAt}
                            onChange={(e) => setRunAt(e.target.value)}
                            className="w-full mt-1 p-2 border border-gray-300 rounded-md"
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={isScheduling}
                    className="bg-primary text-primary-foreground px-6 py-2 rounded-md font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
                >
                    {isScheduling
                        ? "Scheduling..."
                        : `Schedule ${actionType} for ${selectedDishes.length} dish(es)`}
                </button>
            </form>
        </section>
    );
}
