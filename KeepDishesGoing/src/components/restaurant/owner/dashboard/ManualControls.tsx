import {Power, PowerOff} from "lucide-react";

interface Props {
    opening: boolean;
    closing: boolean;
    onOpen: () => void;
    onClose: () => void;
}

export default function ManualControls({opening, closing, onOpen, onClose}: Props) {
    return (
        <div className="flex gap-3 mb-8">
            <button
                onClick={onOpen}
                disabled={opening}
                className="inline-flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 disabled:opacity-50"
            >
                <Power className="h-4 w-4"/> {opening ? "Opening..." : "Open Now"}
            </button>

            <button
                onClick={onClose}
                disabled={closing}
                className="inline-flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 disabled:opacity-50"
            >
                <PowerOff className="h-4 w-4"/> {closing ? "Closing..." : "Close Now"}
            </button>
        </div>
    );
}
