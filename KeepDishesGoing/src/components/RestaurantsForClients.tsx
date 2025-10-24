import {Search} from "lucide-react";

interface RestaurantHeroProps {
    searchTerm: string;
    setSearchTerm: (value: string) => void;
}

export default function RestaurantHero({searchTerm, setSearchTerm}: RestaurantHeroProps) {
    return (
        <section className="bg-secondary/30 py-12 md:py-16">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto text-center space-y-6">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold">
                        Discover our selection of Restaurants
                    </h1>
                    <p className="text-lg text-muted-foreground">
                        Browse curated restaurants offering exceptional dishes delivered directly to your door
                    </p>

                    <div
                        className="bg-white rounded-lg border border-gray-200 p-2 flex items-center gap-2 max-w-2xl mx-auto">
                        <Search className="h-5 w-5 text-muted-foreground ml-2"/>
                        <input
                            type="text"
                            placeholder="Search restaurants or cuisines..."
                            className="flex-1 px-2 py-2 outline-none"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <button
                            onClick={() => setSearchTerm("")}
                            className="bg-primary text-primary-foreground px-6 py-2 rounded-md font-medium hover:bg-primary/90 transition-colors"
                        >
                            Clear
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
