import { Utensils, Tags } from "lucide-react";

interface DishFiltersProps {
    selectedType: string;
    setSelectedType: (value: string) => void;
    selectedTags: string[];
    setSelectedTags: (values: string[]) => void;
}

const dishTypes = ["ALL TYPES", "STARTER", "MAIN", "DESSERT"];
const foodTags = ["VEGAN", "VEGETARIAN", "GLUTEN_FREE", "LACTOSE_FREE", "NUT_FREE"];

export default function DishFilters({
                                        selectedType,
                                        setSelectedType,
                                        selectedTags,
                                        setSelectedTags,
                                    }: DishFiltersProps) {
    function toggleTag(tag: string) {
        if (selectedTags.includes(tag)) {
            setSelectedTags(selectedTags.filter((t) => t !== tag));
        } else {
            setSelectedTags([...selectedTags, tag]);
        }
    }

    return (
        <section className="border-b border-gray-200 bg-white sticky top-0 z-10 shadow-sm">
            <div className="container mx-auto px-4 py-5 space-y-6">
                {/* 🍽 Dish Type Buttons */}
                <div className="flex flex-wrap gap-3 justify-center">
                    {dishTypes.map((type) => (
                        <button
                            key={type}
                            onClick={() =>
                                setSelectedType(
                                    selectedType === type || type === "ALL TYPES" ? "ALL TYPES" : type
                                )
                            }
                            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 shadow-sm flex items-center gap-2
                ${
                                selectedType === type
                                    ? "bg-primary text-primary-foreground shadow-md scale-105"
                                    : "bg-gray-100 text-gray-700 hover:bg-primary/10 hover:text-primary"
                            }`}
                        >
                            <Utensils className="h-4 w-4" />
                            {type === "ALL TYPES"
                                ? "All Dishes"
                                : type.charAt(0) + type.slice(1).toLowerCase()}
                        </button>
                    ))}
                </div>

                {/* 🏷️ Food Tag Buttons */}
                <div className="flex flex-wrap gap-3 justify-center">
                    {foodTags.map((tag) => (
                        <button
                            key={tag}
                            onClick={() => toggleTag(tag)}
                            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 shadow-sm flex items-center gap-2
                ${
                                selectedTags.includes(tag)
                                    ? "bg-primary text-primary-foreground shadow-md scale-105"
                                    : "bg-gray-100 text-gray-700 hover:bg-primary/10 hover:text-primary"
                            }`}
                        >
                            <Tags className="h-4 w-4" />
                            {tag.replace("_", " ").toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())}
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}
