// Mock restaurant data
import {Link} from "react-router";
import Navbar from "../components/Navbar.tsx";
import {ArrowLeft, Clock, Filter, MapPin, Star} from "lucide-react";
import Footer from "../components/Footer.tsx";

const restaurant = {
    id: "1",
    name: "La Bella Vita",
    cuisine: "Italian",
    priceRange: "€€€",
    rating: 4.8,
    reviews: 234,
    address: "123 Via Roma, 2000 Antwerp, Belgium",
    distance: "2.3 km",
    prepTime: "25 min",
    description:
        "Experience authentic Italian fine dining with our carefully curated selection of traditional dishes, prepared with the finest ingredients imported directly from Italy.",
    image: "/italian-restaurant-interior.png",
    openingHours: "Mon-Sat: 12:00 - 22:00, Sun: Closed",
}

// Mock dishes data
const dishes = [
    {
        id: "1",
        name: "Truffle Risotto",
        type: "main",
        price: 28.5,
        description: "Creamy Arborio rice with black truffle shavings and Parmigiano-Reggiano",
        tags: ["gluten", "lactose"],
        image: "/truffle-risotto.png",
        inStock: true,
    },
    {
        id: "2",
        name: "Burrata Caprese",
        type: "starter",
        price: 16.0,
        description: "Fresh burrata cheese with heirloom tomatoes, basil, and aged balsamic",
        tags: ["lactose", "vegetarian"],
        image: "/burrata-caprese.jpg",
        inStock: true,
    },
    {
        id: "3",
        name: "Osso Buco",
        type: "main",
        price: 34.0,
        description: "Braised veal shanks in white wine with gremolata and saffron risotto",
        tags: ["gluten"],
        image: "/osso-buco.png",
        inStock: true,
    },
    {
        id: "4",
        name: "Tiramisu",
        type: "dessert",
        price: 12.0,
        description: "Classic Italian dessert with espresso-soaked ladyfingers and mascarpone",
        tags: ["lactose", "gluten"],
        image: "/classic-tiramisu.png",
        inStock: true,
    },
    {
        id: "5",
        name: "Panna Cotta",
        type: "dessert",
        price: 10.5,
        description: "Silky vanilla cream with berry compote",
        tags: ["lactose"],
        image: "/creamy-panna-cotta.png",
        inStock: false,
    },
    {
        id: "6",
        name: "Carpaccio di Manzo",
        type: "starter",
        price: 18.0,
        description: "Thinly sliced beef tenderloin with arugula, parmesan, and truffle oil",
        tags: ["lactose"],
        image: "../assets/images/beef-carpaccio.png",
        inStock: true,
    },
]

export default function RestaurantPage() {
    return (
        <div className="min-h-screen">
            <Navbar />

            {/* Back Button */}
            <div className="container mx-auto px-4 py-4">
                <Link
                    to="/restaurants"
                    className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Back to restaurants</span>
                </Link>
            </div>

            {/* Restaurant Header */}
            <section className="container mx-auto px-4 pb-8">
                <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                    <div className="h-64 md:h-80 bg-gradient-to-br from-amber-100 to-orange-100" />

                    <div className="p-6 md:p-8 space-y-6">
                        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                            <div className="space-y-3">
                                <div className="flex items-center gap-3">
                                    <h1 className="text-3xl md:text-4xl font-serif font-bold">{restaurant.name}</h1>
                                    <span className="text-lg font-medium text-muted-foreground">{restaurant.priceRange}</span>
                                </div>

                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                    <div className="flex items-center gap-1">
                                        <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                                        <span className="font-medium text-foreground">{restaurant.rating}</span>
                                        <span>({restaurant.reviews} reviews)</span>
                                    </div>
                                    <span>•</span>
                                    <span>{restaurant.cuisine}</span>
                                </div>

                                <p className="text-muted-foreground max-w-2xl">{restaurant.description}</p>

                                <div className="flex flex-wrap gap-4 text-sm">
                                    <div className="flex items-center gap-2">
                                        <MapPin className="h-4 w-4 text-muted-foreground" />
                                        <span>{restaurant.address}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Clock className="h-4 w-4 text-muted-foreground" />
                                        <span>{restaurant.openingHours}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-secondary/50 rounded-lg p-4 space-y-2 md:min-w-[200px]">
                                <div className="text-sm text-muted-foreground">Estimated delivery</div>
                                <div className="text-2xl font-semibold">{restaurant.prepTime}</div>
                                <div className="text-sm text-muted-foreground">{restaurant.distance} away</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Filters and Sorting */}
            <section className="border-y border-gray-200 bg-white sticky top-0 z-10">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="flex flex-wrap gap-2">
                            <button className="px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium">
                                All
                            </button>
                            <button className="px-4 py-2 rounded-full border border-gray-300 hover:border-primary hover:bg-primary/5 transition-colors text-sm font-medium">
                                Starters
                            </button>
                            <button className="px-4 py-2 rounded-full border border-gray-300 hover:border-primary hover:bg-primary/5 transition-colors text-sm font-medium">
                                Mains
                            </button>
                            <button className="px-4 py-2 rounded-full border border-gray-300 hover:border-primary hover:bg-primary/5 transition-colors text-sm font-medium">
                                Desserts
                            </button>
                        </div>

                        <div className="flex items-center gap-3">
                            <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 hover:border-primary hover:bg-primary/5 transition-colors text-sm font-medium">
                                <Filter className="h-4 w-4" />
                                <span>Dietary</span>
                            </button>
                            <select className="px-4 py-2 rounded-lg border border-gray-300 hover:border-primary text-sm font-medium outline-none cursor-pointer">
                                <option>Sort by: Featured</option>
                                <option>Price: Low to High</option>
                                <option>Price: High to Low</option>
                                <option>Name: A-Z</option>
                            </select>
                        </div>
                    </div>
                </div>
            </section>

            {/* Menu/Dishes */}
            <section className="py-12">
                <div className="container mx-auto px-4">
                    <h2 className="text-2xl font-serif font-bold mb-6">Our Menu</h2>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {dishes.map((dish) => (
                            <div
                                key={dish.id}
                                className={`bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow ${!dish.inStock ? "opacity-60" : ""}`}
                            >
                                <div className="relative">
                                    <div className="h-48 bg-gradient-to-br from-amber-50 to-orange-50" />
                                    {!dish.inStock && (
                                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                                            <span className="bg-white px-4 py-2 rounded-full text-sm font-semibold">Out of Stock</span>
                                        </div>
                                    )}
                                </div>

                                <div className="p-5 space-y-3">
                                    <div className="flex items-start justify-between gap-2">
                                        <h3 className="text-lg font-semibold">{dish.name}</h3>
                                        <span className="text-lg font-bold whitespace-nowrap">€{dish.price.toFixed(2)}</span>
                                    </div>

                                    <p className="text-sm text-muted-foreground line-clamp-2">{dish.description}</p>

                                    <div className="flex flex-wrap gap-2">
                                        {dish.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="px-2 py-1 bg-secondary text-secondary-foreground rounded-md text-xs font-medium"
                                            >
                        {tag}
                      </span>
                                        ))}
                                    </div>

                                    <button
                                        disabled={!dish.inStock}
                                        className="w-full py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {dish.inStock ? "Add to Basket" : "Unavailable"}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}