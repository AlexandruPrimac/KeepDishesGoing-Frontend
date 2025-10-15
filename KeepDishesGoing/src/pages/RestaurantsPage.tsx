import Navbar from "../components/Navbar.tsx";
import {MapPin, Search} from "lucide-react";
import Footer from "../components/Footer.tsx";

export default function RestaurantsPage() {
    return (
        <div className="min-h-screen">
            <Navbar />

            {/* Hero Section */}
            <section className="bg-secondary/30 py-12 md:py-16">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center space-y-6">
                        <h1 className="text-4xl md:text-5xl font-serif font-bold">Discover our selection of Restaurants</h1>
                        <p className="text-lg text-muted-foreground">
                            Browse curated restaurants offering exceptional dishes delivered directly to your door
                        </p>

                        {/* Search Bar */}
                        <div className="bg-white rounded-lg border border-gray-200 p-2 flex items-center gap-2 max-w-2xl mx-auto">
                            <Search className="h-5 w-5 text-muted-foreground ml-2" />
                            <input
                                type="text"
                                placeholder="Search restaurants or cuisines..."
                                className="flex-1 px-2 py-2 outline-none"
                            />
                            <button className="bg-primary text-primary-foreground px-6 py-2 rounded-md font-medium hover:bg-primary/90 transition-colors">
                                Search
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Filters */}
            <section className="border-b border-gray-200 bg-white sticky top-0 z-10">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex flex-wrap gap-3">
                        <button className="px-4 py-2 rounded-full border border-gray-300 hover:border-primary hover:bg-primary/5 transition-colors text-sm font-medium">
                            All Cuisines
                        </button>
                        <button className="px-4 py-2 rounded-full border border-gray-300 hover:border-primary hover:bg-primary/5 transition-colors text-sm font-medium">
                            Italian
                        </button>
                        <button className="px-4 py-2 rounded-full border border-gray-300 hover:border-primary hover:bg-primary/5 transition-colors text-sm font-medium">
                            French
                        </button>
                        <button className="px-4 py-2 rounded-full border border-gray-300 hover:border-primary hover:bg-primary/5 transition-colors text-sm font-medium">
                            Japanese
                        </button>
                        <button className="px-4 py-2 rounded-full border border-gray-300 hover:border-primary hover:bg-primary/5 transition-colors text-sm font-medium">
                            € - €€€€
                        </button>
                        <button className="px-4 py-2 rounded-full border border-gray-300 hover:border-primary hover:bg-primary/5 transition-colors text-sm font-medium">
                            Distance
                        </button>
                    </div>
                </div>
            </section>

            {/* Restaurant List */}
            <section className="py-12">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Restaurant Card 1 */}
                        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                            <div className="h-48 bg-gradient-to-br from-amber-100 to-orange-100" />
                            <div className="p-6 space-y-3">
                                <div className="flex items-start justify-between">
                                    <h3 className="text-xl font-semibold">La Bella Vita</h3>
                                    <span className="text-sm font-medium text-muted-foreground">€€€</span>
                                </div>
                                <p className="text-sm text-muted-foreground">Italian • Fine Dining</p>
                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                    <div className="flex items-center gap-1">
                                        <MapPin className="h-4 w-4" />
                                        <span>2.3 km</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <span>⏱️ 35-45 min</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Restaurant Card 2 */}
                        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                            <div className="h-48 bg-gradient-to-br from-blue-100 to-indigo-100" />
                            <div className="p-6 space-y-3">
                                <div className="flex items-start justify-between">
                                    <h3 className="text-xl font-semibold">Le Petit Bistro</h3>
                                    <span className="text-sm font-medium text-muted-foreground">€€</span>
                                </div>
                                <p className="text-sm text-muted-foreground">French • Bistro</p>
                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                    <div className="flex items-center gap-1">
                                        <MapPin className="h-4 w-4" />
                                        <span>1.8 km</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <span>⏱️ 30-40 min</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Restaurant Card 3 */}
                        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                            <div className="h-48 bg-gradient-to-br from-red-100 to-pink-100" />
                            <div className="p-6 space-y-3">
                                <div className="flex items-start justify-between">
                                    <h3 className="text-xl font-semibold">Sakura Sushi</h3>
                                    <span className="text-sm font-medium text-muted-foreground">€€€€</span>
                                </div>
                                <p className="text-sm text-muted-foreground">Japanese • Sushi</p>
                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                    <div className="flex items-center gap-1">
                                        <MapPin className="h-4 w-4" />
                                        <span>3.1 km</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <span>⏱️ 40-50 min</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Empty State Message */}
                    <div className="text-center mt-12 text-muted-foreground">
                        <p>More restaurants coming soon...</p>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}
