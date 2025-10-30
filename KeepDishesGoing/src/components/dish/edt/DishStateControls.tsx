import { CheckCircle, XCircle, AlertTriangle } from "lucide-react";

interface DishStateControlsProps {
    currentState: string;
    isChangingState: boolean;
    onStateChange: (action: "publish" | "unpublish" | "outOfStock") => void;
}

/**
 * Buttons for managing dish state (published, unpublished, out of stock)
 */
export default function DishStateControls({
                                              currentState,
                                              isChangingState,
                                              onStateChange,
                                          }: DishStateControlsProps) {
    return (
        <div className="flex items-center gap-4">
            {/* Publish button */}
            <button
                onClick={() => onStateChange("publish")}
                disabled={isChangingState || currentState === "PUBLISHED"}
                className={`px-4 py-2 rounded-md font-medium flex items-center gap-2 transition-colors ${
                    currentState === "PUBLISHED"
                        ? "bg-green-600 text-white"
                        : "bg-gray-200 hover:bg-green-500 hover:text-white"
                }`}
            >
                <CheckCircle className="h-4 w-4" />
                {isChangingState && currentState !== "PUBLISHED"
                    ? "Publishing..."
                    : "Published"}
            </button>

            {/* Unpublish button */}
            <button
                onClick={() => onStateChange("unpublish")}
                disabled={isChangingState || currentState === "UNPUBLISHED"}
                className={`px-4 py-2 rounded-md font-medium flex items-center gap-2 transition-colors ${
                    currentState === "UNPUBLISHED"
                        ? "bg-blue-600 text-white"
                        : "bg-gray-200 hover:bg-blue-500 hover:text-white"
                }`}
            >
                <XCircle className="h-4 w-4" />
                {isChangingState && currentState !== "UNPUBLISHED"
                    ? "Unpublishing..."
                    : "Unpublished"}
            </button>

            {/* Out of stock button */}
            <button
                onClick={() => onStateChange("outOfStock")}
                disabled={isChangingState || currentState === "OUT_OF_STOCK"}
                className={`px-4 py-2 rounded-md font-medium flex items-center gap-2 transition-colors ${
                    currentState === "OUT_OF_STOCK"
                        ? "bg-yellow-500 text-white"
                        : "bg-gray-200 hover:bg-yellow-400 hover:text-white"
                }`}
            >
                <AlertTriangle className="h-4 w-4" />
                {isChangingState && currentState !== "OUT_OF_STOCK"
                    ? "Updating..."
                    : "Out of Stock"}
            </button>
        </div>
    );
}