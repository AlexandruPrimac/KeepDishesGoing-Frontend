import {Timer} from "lucide-react";
import {cuisineTypes} from "../../model/restaurant.ts";

interface RestaurantFiltersProps {
    selectedCuisine: string;
    setSelectedCuisine: (value: string) => void;
    selectedPrice: string;
    setSelectedPrice: (value: string) => void;
    maxPrepTime: number;
    setMaxPrepTime: (value: number) => void;
}

const priceCategories = ["All Prices", "CHEAP", "REGULAR", "EXPENSIVE", "PREMIUM"];

export default function RestaurantFilters({
                                              selectedCuisine,
                                              setSelectedCuisine,
                                              selectedPrice,
                                              setSelectedPrice,
                                              maxPrepTime,
                                              setMaxPrepTime,
                                          }: RestaurantFiltersProps) {
    return (
        <section className="border-b border-gray-200 bg-white sticky top-0 z-10 shadow-sm">
            <div className="container mx-auto px-4 py-5 space-y-6">
                {/* Cuisine Buttons */}
                <div className="flex flex-wrap gap-3 justify-center">
                    {cuisineTypes.map((type) => (
                        <button
                            key={type}
                            onClick={() =>
                                setSelectedCuisine(type === selectedCuisine ? "All Cuisines" : type)
                            }
                            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 shadow-sm 
              ${
                                selectedCuisine === type
                                    ? "bg-primary text-primary-foreground shadow-md scale-105"
                                    : "bg-gray-100 text-gray-700 hover:bg-primary/10 hover:text-primary"
                            }`}
                        >
                            {type}
                        </button>
                    ))}
                </div>

                {/* 💸 Price Category Buttons */}
                <div className="flex flex-wrap gap-3 justify-center">
                    {priceCategories.map((price) => (
                        <button
                            key={price}
                            onClick={() =>
                                setSelectedPrice(price === selectedPrice ? "All Prices" : price)
                            }
                            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 shadow-sm 
              ${
                                selectedPrice === price
                                    ? "bg-primary text-white shadow-md scale-105"
                                    : "bg-gray-100 text-gray-700 hover:bg-primary/10 hover:text-primary"
                            }`}
                        >
                            {price === "All Prices"
                                ? "All Prices"
                                : price === "CHEAP"
                                    ? "€"
                                    : price === "REGULAR"
                                        ? "€€"
                                        : price === "EXPENSIVE"
                                            ? "€€€"
                                            : "€€€€"}
                        </button>
                    ))}
                </div>

                {/* ⏱️ Prep Time Slider */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-center gap-6">
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <Timer className="h-4 w-4"/>
                        <span className="text-sm font-medium">
              Max Preparation Time:{" "}
                            <span className="text-foreground font-semibold">{maxPrepTime} min</span>
            </span>
                    </div>

                    <div className="relative w-full md:w-1/2">
                        <input
                            type="range"
                            min={0}
                            max={120}
                            step={5}
                            value={maxPrepTime}
                            onChange={(e) => setMaxPrepTime(Number(e.target.value))}
                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary transition-all"
                            style={{
                                background: `linear-gradient(to right, var(--primary) ${
                                    (maxPrepTime / 120) * 100
                                }%, #e5e7eb ${(maxPrepTime / 120) * 100}%)`,
                            }}
                        />
                        <div className="flex justify-between text-xs text-muted-foreground mt-1 px-1">
                            <span>0</span>
                            <span>60</span>
                            <span>120</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
