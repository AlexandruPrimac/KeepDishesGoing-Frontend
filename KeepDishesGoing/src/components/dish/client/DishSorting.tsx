import { ArrowDownAZ, ArrowUpAZ, Filter } from "lucide-react";

interface DishSortingProps {
    sortBy: string;
    setSortBy: (value: string) => void;
    sortDirection: string;
    setSortDirection: (value: string) => void;
}

const sortOptions = [
    { label: "Price", value: "price" },
    { label: "Name", value: "name" },
];

export default function DishSorting({
                                        sortBy,
                                        setSortBy,
                                        sortDirection,
                                        setSortDirection,
                                    }: DishSortingProps) {
    return (
        <div className="space-y-6">
            {/* Sort Section */}
            <div>
                <div className="flex items-center gap-2 text-gray-600 mb-3">
                    <Filter className="h-4 w-4" />
                    <span className="text-sm font-medium uppercase tracking-wide">Sort By</span>
                </div>
                <div className="flex flex-wrap gap-3">
                    {sortOptions.map((option) => (
                        <button
                            key={option.value}
                            onClick={() => setSortBy(option.value)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 shadow-sm 
                                ${
                                sortBy === option.value
                                    ? "bg-black text-white shadow-md scale-105"
                                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                            }`}
                        >
                            {option.label}
                        </button>
                    ))}
                    <button
                        onClick={() =>
                            setSortDirection(sortDirection === "asc" ? "desc" : "asc")
                        }
                        className={`flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-full transition-all duration-200 shadow-sm
                            ${
                            sortDirection === "asc"
                                ? "bg-black text-white shadow-md scale-105"
                                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                    >
                        {sortDirection === "asc" ? (
                            <>
                                <ArrowUpAZ className="h-4 w-4" />
                                Ascending
                            </>
                        ) : (
                            <>
                                <ArrowDownAZ className="h-4 w-4" />
                                Descending
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}