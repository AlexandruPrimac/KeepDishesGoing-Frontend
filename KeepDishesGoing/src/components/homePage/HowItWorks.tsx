/**
 * HowItWorks section - explains how the platform works for both customers and restaurant owners.
 */
export default function HowItWorks() {
    const customerSteps = [
        {
            num: "1",
            title: "Explore Restaurants",
            desc: "Browse curated fine-dining establishments by cuisine, price range, and location.",
        },
        {
            num: "2",
            title: "Build Your Order",
            desc: "Select from available dishes with real-time stock and preparation time estimates.",
        },
        {
            num: "3",
            title: "Track & Enjoy",
            desc: "Follow your order from kitchen to doorstep with transparent status updates.",
        },
    ];

    const ownerSteps = [
        {
            num: "1",
            title: "Control Your Menu",
            desc: "Edit dishes as drafts, schedule changes, and manage availability in real-time.",
        },
        {
            num: "2",
            title: "Accept Orders Promptly",
            desc: "Review and decide on orders within 5 minutes to keep customers informed.",
        },
        {
            num: "3",
            title: "Seamless Handoff",
            desc: "Mark orders ready for pickup and let delivery partners handle the rest.",
        },
    ];

    const renderSteps = (steps: typeof customerSteps, variant: "primary" | "accent") => (
        <div className="space-y-6">
            {steps.map((step) => (
                <div key={step.num} className="flex gap-4">
                    <div
                        className={`flex-shrink-0 h-10 w-10 rounded-full ${
                            variant === "primary"
                                ? "bg-primary text-primary-foreground"
                                : "bg-accent text-accent-foreground"
                        } flex items-center justify-center font-semibold`}
                    >
                        {step.num}
                    </div>
                    <div>
                        <h4 className="font-semibold mb-1">{step.title}</h4>
                        <p className="text-muted-foreground">{step.desc}</p>
                    </div>
                </div>
            ))}
        </div>
    );

    return (
        <section id="how-it-works" className="py-20 md:py-32">
            <div className="container mx-auto px-4">
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
                    <div className="space-y-8">
                        <div>
                            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">For Customers</h2>
                            <p className="text-lg text-muted-foreground">
                                Discover exceptional dining experiences near you.
                            </p>
                        </div>
                        {renderSteps(customerSteps, "primary")}
                    </div>

                    <div className="space-y-8">
                        <div>
                            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">For Owners</h2>
                            <p className="text-lg text-muted-foreground">
                                Manage your restaurant with precision and control.
                            </p>
                        </div>
                        {renderSteps(ownerSteps, "accent")}
                    </div>
                </div>
            </div>
        </section>
    );
}
