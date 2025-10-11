export default function Features() {
    const features = [
        {
            title: "Browse restaurants",
            desc: "Filter by cuisine, rating, delivery time, and price.",
        },
        {
            title: "Customize your order",
            desc: "Pick dishes, add notes, and track preparation in real time.",
        },
        {
            title: "Fast, secure checkout",
            desc: "Pay with your preferred method and save favorites.",
        },
    ];

    return (
        <section id="how-it-works" className="py-16 bg-gray-50">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
                    How it works
                </h2>
                <div className="grid md:grid-cols-3 gap-6">
                    {features.map((f) => (
                        <div
                            key={f.title}
                            className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
                        >
                            <h3 className="font-semibold text-gray-900">{f.title}</h3>
                            <p className="mt-2 text-sm text-gray-600">{f.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
