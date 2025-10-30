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
        <div className="space-y-6">
            {/* Dish Type Section */}
            <div>
                <div className="flex items-center gap-2 text-gray-600 mb-3">
                    <Utensils className="h-4 w-4" />
                    <span className="text-sm font-medium uppercase tracking-wide">Dish Type</span>
                </div>
                <div className="flex flex-wrap gap-3">
                    {dishTypes.map((type) => (
                        <button
                            key={type}
                            onClick={() =>
                                setSelectedType(
                                    selectedType === type || type === "ALL TYPES" ? "ALL TYPES" : type
                                )
                            }
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 shadow-sm
                                ${
                                selectedType === type
                                    ? "bg-black text-white shadow-md scale-105"
                                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                            }`}
                        >
                            {type === "ALL TYPES"
                                ? "All Dishes"
                                : type.charAt(0) + type.slice(1).toLowerCase()}
                        </button>
                    ))}
                </div>
            </div>

            {/* Food Tags Section */}
            <div>
                <div className="flex items-center gap-2 text-gray-600 mb-3">
                    <Tags className="h-4 w-4" />
                    <span className="text-sm font-medium uppercase tracking-wide">Dietary Tags</span>
                </div>
                <div className="flex flex-wrap gap-3">
                    {foodTags.map((tag) => (
                        <button
                            key={tag}
                            onClick={() => toggleTag(tag)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 shadow-sm
                                ${
                                selectedTags.includes(tag)
                                    ? "bg-black text-white shadow-md scale-105"
                                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                            }`}
                        >
                            {tag.replace("_", " ").toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}