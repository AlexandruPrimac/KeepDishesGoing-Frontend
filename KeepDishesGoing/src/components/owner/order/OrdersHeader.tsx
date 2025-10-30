import {ArrowLeft, ListChecks} from "lucide-react";
import {Link} from "react-router-dom";

/**
 * OrdersHeader
 * Page header for the restaurant owner’s order management section.
 */
export default function OrdersHeader() {
    return (
        <div className="mb-8">
            <Link
                to="/owner/dashboard"
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4"
            >
                <ArrowLeft className="h-4 w-4"/>
                Back to Dashboard
            </Link>

            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-4xl font-serif font-bold mb-1 flex items-center gap-3">
                        <ListChecks className="h-8 w-8"/>
                        Order Management
                    </h1>
                    <p className="text-muted-foreground">
                        Review and manage incoming orders
                    </p>
                </div>
            </div>
        </div>
    );
}
