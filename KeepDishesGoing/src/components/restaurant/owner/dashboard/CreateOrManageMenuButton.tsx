import {ClipboardList, Plus} from "lucide-react";
import {Link} from "react-router";

interface Props {
    hasMenu: boolean;
    restaurantId: string;
    loading: boolean;
    onCreate: () => void;
}

export default function CreateOrManageMenuButton({hasMenu, restaurantId, loading, onCreate}: Props) {
    if (!hasMenu) {
        return (
            <button
                onClick={onCreate}
                disabled={loading}
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-md font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
            >
                <Plus className="h-4 w-4"/>
                {loading ? "Creating..." : "Create Menu"}
            </button>
        );
    }

    return (
        <Link
            to={`/owner/menu/${restaurantId}`}
            className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-4 py-2 rounded-md font-medium hover:bg-secondary/90 transition-colors"
        >
            <ClipboardList className="h-4 w-4"/>
            Manage Menu
        </Link>
    );
}
