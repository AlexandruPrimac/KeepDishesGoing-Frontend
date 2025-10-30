import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

/**
 * Header section with back button and checkout title
 */
export default function CheckoutHeader() {
    return (
        <div className="flex items-center justify-between mb-8">
            <Link
                to="/basket"
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
                <ArrowLeft className="h-4 w-4" />
                Back to Basket
            </Link>
            <h1 className="text-3xl font-serif font-bold text-center">Checkout</h1>
        </div>
    );
}