import Navbar from "../components/Navbar.tsx";
import Hero from "../components/Hero.tsx";
import Features from "../components/Features.tsx";
import CTA from "../components/CTA.tsx";
import Footer from "../components/Footer.tsx";

export default function HomePage() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-white text-gray-900">
            <Navbar />
            <main>
                <Hero />
                <Features />
                <section className="py-16 bg-white/60 backdrop-blur-sm">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            🍽️ Popular Restaurants
                        </h2>
                        <p className="text-gray-600 mb-10">
                            Discover trending places loved by our community.
                        </p>

                        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                            {[
                                {
                                    name: "Mamma Mia",
                                    cuisine: "Italian",
                                    image:
                                        "https://images.unsplash.com/photo-1604908554007-19f9f2a19b87?q=80&w=800&auto=format&fit=crop",
                                },
                                {
                                    name: "Spice Route",
                                    cuisine: "Indian",
                                    image:
                                        "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop",
                                },
                                {
                                    name: "Green Bowl",
                                    cuisine: "Vegan",
                                    image:
                                        "https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=800&auto=format&fit=crop",
                                },
                            ].map((r) => (
                                <div
                                    key={r.name}
                                    className="rounded-3xl overflow-hidden bg-white shadow-md hover:shadow-lg transition-all hover:-translate-y-1"
                                >
                                    <div className="h-48 w-full overflow-hidden">
                                        <img
                                            src={r.image}
                                            alt={r.name}
                                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                                        />
                                    </div>
                                    <div className="p-5 text-left">
                                        <h3 className="font-semibold text-lg">{r.name}</h3>
                                        <p className="text-sm text-gray-500">{r.cuisine}</p>
                                        <button className="mt-4 w-full bg-amber-500 hover:bg-amber-600 text-white font-medium py-2 rounded-xl transition-colors">
                                            View Menu
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
                <CTA />
            </main>
            <Footer />
        </div>
    );
}