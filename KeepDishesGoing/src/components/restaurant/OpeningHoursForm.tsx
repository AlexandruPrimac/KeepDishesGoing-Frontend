import {Calendar, Save} from "lucide-react";

interface Props {
    hours: Record<string, string>;
    saving: boolean;
    onChange: (day: string, time: string) => void;
    onSave: (e: React.FormEvent) => void;
}

export default function OpeningHoursForm({hours, saving, onChange, onSave}: Props) {
    return (
        <section className="border border-border rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Calendar className="h-5 w-5"/> Opening Hours
            </h3>

            <form onSubmit={onSave} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-3">
                    {Object.entries(hours).map(([day, time]) => (
                        <div
                            key={day}
                            className="flex items-center justify-between p-3 bg-muted rounded-lg"
                        >
                            <span className="font-medium capitalize">{day}</span>
                            <input
                                type="text"
                                value={time}
                                onChange={(e) => onChange(day, e.target.value)}
                                className="ml-4 w-40 p-1 border border-gray-300 rounded-md text-sm"
                            />
                        </div>
                    ))}
                </div>

                <div className="flex justify-end">
                    <button
                        type="submit"
                        disabled={saving}
                        className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2 rounded-md font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
                    >
                        <Save className="h-4 w-4"/>
                        {saving ? "Saving..." : "Save Changes"}
                    </button>
                </div>
            </form>
        </section>
    );
}
