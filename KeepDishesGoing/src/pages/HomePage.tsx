import Navbar from "../components/pageEssentials/Navbar.tsx";
import Hero from "../components/pageEssentials/Hero.tsx";
import Footer from "../components/pageEssentials/Footer.tsx";
import {ChefHat, Clock, Shield, Users} from "lucide-react";
import {Link} from "react-router";
import {HashLink} from "react-router-hash-link"

export default function HomePage() {
    return (
        <div className="min-h-screen">
            <Navbar/>
            <Hero/>

            {/* Features Grid */}
            <section id="features" className="bg-secondary/30 py-20 md:py-32">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">
                            Why Choose Keep Dishes Going
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            Built for restaurants that value quality over quantity, and customers who expect excellence
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        <div
                            className="bg-white rounded-lg border border-gray-200 p-8 space-y-4 hover:shadow-lg transition-shadow">
                            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                                <ChefHat className="h-6 w-6 text-primary"/>
                            </div>
                            <h3 className="text-xl font-semibold">Curated Selection</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                Maximum 10 dishes per restaurant. Fine-dining establishments with deliberately tight,
                                exceptional menus that change with the seasons.
                            </p>
                        </div>

                        <div
                            className="bg-white rounded-lg border border-gray-200 p-8 space-y-4 hover:shadow-lg transition-shadow">
                            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                                <Clock className="h-6 w-6 text-primary"/>
                            </div>
                            <h3 className="text-xl font-semibold">Real-Time Updates</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                Live menu changes, instant availability updates, and transparent order tracking from
                                kitchen to your door.
                            </p>
                        </div>

                        <div
                            className="bg-white rounded-lg border border-gray-200 p-8 space-y-4 hover:shadow-lg transition-shadow">
                            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                                <Shield className="h-6 w-6 text-primary"/>
                            </div>
                            <h3 className="text-xl font-semibold">Reliable Service</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                Prompt order decisions, accurate preparation times, and seamless handoff to delivery
                                partners you can trust.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section id="how-it-works" className="py-20 md:py-32">
                <div className="container mx-auto px-4">
                    <div className="max-w-6xl mx-auto">
                        <div className="grid md:grid-cols-2 gap-16 items-center">
                            <div className="space-y-8">
                                <div>
                                    <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">
                                        For Customers
                                    </h2>
                                    <p className="text-lg text-muted-foreground">
                                        Discover exceptional dining experiences near you
                                    </p>
                                </div>

                                <div className="space-y-6">
                                    {[
                                        {
                                            num: "1",
                                            title: "Explore Restaurants",
                                            desc: "Browse curated fine-dining establishments by cuisine, price range, and location"
                                        },
                                        {
                                            num: "2",
                                            title: "Build Your Order",
                                            desc: "Select from available dishes with real-time stock and preparation time estimates"
                                        },
                                        {
                                            num: "3",
                                            title: "Track & Enjoy",
                                            desc: "Follow your order from kitchen to doorstep with transparent status updates"
                                        }
                                    ].map((step) => (
                                        <div key={step.num} className="flex gap-4">
                                            <div
                                                className="flex-shrink-0 h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                                                {step.num}
                                            </div>
                                            <div>
                                                <h4 className="font-semibold mb-1">{step.title}</h4>
                                                <p className="text-muted-foreground">{step.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* For Owners */}
                            <div className="space-y-8">
                                <div>
                                    <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">
                                        For Owners
                                    </h2>
                                    <p className="text-lg text-muted-foreground">
                                        Manage your restaurant with precision and control
                                    </p>
                                </div>

                                <div className="space-y-6">
                                    {[
                                        {
                                            num: "1",
                                            title: "Control Your Menu",
                                            desc: "Edit dishes as drafts, schedule changes, and manage availability in real-time"
                                        },
                                        {
                                            num: "2",
                                            title: "Accept Orders Promptly",
                                            desc: "Review and decide on orders within 5 minutes to keep customers informed"
                                        },
                                        {
                                            num: "3",
                                            title: "Seamless Handoff",
                                            desc: "Mark orders ready for pickup and let our delivery partners handle the rest"
                                        }
                                    ].map((step) => (
                                        <div key={step.num} className="flex gap-4">
                                            <div
                                                className="flex-shrink-0 h-10 w-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-semibold">
                                                {step.num}
                                            </div>
                                            <div>
                                                <h4 className="font-semibold mb-1">{step.title}</h4>
                                                <p className="text-muted-foreground">{step.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section id="about" className="bg-secondary/40 py-20 md:py-32 text-center">
                <div className="container mx-auto px-4 max-w-4xl space-y-6">
                    <h2 className="text-3xl md:text-5xl font-serif font-bold">About Keep Dishes Going</h2>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                        Keep Dishes Going is a curated fine-dining delivery platform that bridges restaurants and food
                        lovers
                        through simplicity, quality, and precision. We believe that food delivery should feel as refined
                        as
                        dining in — and that every dish deserves to shine.
                    </p>
                    <HashLink smooth to="/#features" className="text-primary font-medium hover:underline">
                        Discover our key features
                    </HashLink>
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-primary text-primary-foreground py-20 md:py-32">
                <div className="container mx-auto px-4 text-center">
                    <div className="max-w-3xl mx-auto space-y-8">
                        <h2 className="text-4xl md:text-6xl font-serif font-bold text-balance">
                            Ready to experience fine dining, delivered?
                        </h2>
                        <p className="text-xl text-primary-foreground/80 leading-relaxed">
                            Join Keep Dishes Going today and discover why quality matters more than quantity
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                            <Link
                                to="/restaurants"
                                className="inline-flex items-center justify-center rounded-lg bg-white text-gray-900 px-8 py-4 text-lg font-medium hover:bg-gray-100 transition-colors"
                            >
                                <Users className="mr-2 h-5 w-5"/>
                                Start Ordering
                            </Link>
                            <Link
                                to="/owner/dashboard"
                                className="inline-flex items-center justify-center rounded-lg border-2 border-white/20 text-white px-8 py-4 text-lg font-medium hover:bg-white/10 transition-colors"
                            >
                                <ChefHat className="mr-2 h-5 w-5"/>
                                List Your Restaurant
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <Footer/>
        </div>
    )
}
