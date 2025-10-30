import { ChefHat, Clock, Shield } from "lucide-react";

/**
 * Features section - highlights the platform's main advantages.
 */
export default function Features() {
    const features = [
        {
            icon: <ChefHat className="h-6 w-6 text-primary" />,
            title: "Curated Selection",
            description:
                "Maximum 10 dishes per restaurant. Fine-dining establishments with exceptional, seasonal menus.",
        },
        {
            icon: <Clock className="h-6 w-6 text-primary" />,
            title: "Real-Time Updates",
            description:
                "Live menu changes, instant availability updates, and transparent order tracking from kitchen to door.",
        },
        {
            icon: <Shield className="h-6 w-6 text-primary" />,
            title: "Reliable Service",
            description:
                "Prompt order decisions, accurate prep times, and seamless handoff to trusted delivery partners.",
        },
    ];

    return (
        <section id="features" className="bg-secondary/30 py-20 md:py-32">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">
                        Why Choose Keep Dishes Going
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Built for restaurants that value quality over quantity, and customers who expect excellence.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {features.map(({ icon, title, description }) => (
                        <div
                            key={title}
                            className="bg-white rounded-lg border border-gray-200 p-8 space-y-4 hover:shadow-lg transition-shadow"
                        >
                            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                                {icon}
                            </div>
                            <h3 className="text-xl font-semibold">{title}</h3>
                            <p className="text-muted-foreground leading-relaxed">{description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
