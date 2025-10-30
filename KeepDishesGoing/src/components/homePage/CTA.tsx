import { Link } from "react-router";
import { Users, ChefHat } from "lucide-react";

/**
 * CTA section - prompts users to take action (order or list restaurant).
 */
export default function CTA() {
    return (
        <section className="bg-primary text-primary-foreground py-20 md:py-32">
            <div className="container mx-auto px-4 text-center">
                <div className="max-w-3xl mx-auto space-y-8">
                    <h2 className="text-4xl md:text-6xl font-serif font-bold text-balance">
                        Ready to experience fine dining, delivered?
                    </h2>
                    <p className="text-xl text-primary-foreground/80 leading-relaxed">
                        Join Keep Dishes Going today and discover why quality matters more than quantity.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                        <Link
                            to="/restaurants"
                            className="inline-flex items-center justify-center rounded-lg bg-white text-gray-900 px-8 py-4 text-lg font-medium hover:bg-gray-100 transition-colors"
                        >
                            <Users className="mr-2 h-5 w-5" />
                            Start Ordering
                        </Link>

                        <Link
                            to="/owner/dashboard"
                            className="inline-flex items-center justify-center rounded-lg border-2 border-white/20 text-white px-8 py-4 text-lg font-medium hover:bg-white/10 transition-colors"
                        >
                            <ChefHat className="mr-2 h-5 w-5" />
                            List Your Restaurant
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
