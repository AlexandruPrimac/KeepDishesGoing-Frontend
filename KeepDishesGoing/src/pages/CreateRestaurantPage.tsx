import {useForm} from "react-hook-form";
import Navbar from "../components/common/Navbar.tsx";
import {Calendar, ChefHat, Clock, ImageIcon, Mail, MapPin, Utensils} from "lucide-react";
import Footer from "../components/common/Footer.tsx";
import {useState} from "react";
import {useCreateRestaurant} from "../hooks/restaurant/useCreateRestaurant.ts";
import type {RestaurantCreateDto} from "../model/restaurant.ts";
import {useNavigate} from "react-router-dom";

export type RestaurantFormData = {
    name: string;
    street: string;
    number: string;
    postalCode: string;
    city: string;
    contactEmail: string;
    pictureUrl: string;
    cuisineType: string;
    priceCategory: string;
    preparationMinutes: number;
    monday: string;
    tuesday: string;
    wednesday: string;
    thursday: string;
    friday: string;
    saturday: string;
    sunday: string;
};

export default function CreateRestaurantPage() {
    const {register, handleSubmit, formState: {errors}, reset} = useForm<RestaurantFormData>();
    const [loading, setLoading] = useState(false);
    const createRestaurant = useCreateRestaurant();
    const navigate = useNavigate();

    const onSubmit = async (data: RestaurantFormData) => {
        const payload: RestaurantCreateDto = {
            name: data.name,
            address: {
                street: data.street,
                number: data.number,
                postalCode: data.postalCode,
                city: data.city,
            },
            contactEmail: data.contactEmail,
            pictureUrl: data.pictureUrl,
            cuisineType: data.cuisineType.toUpperCase(),
            priceCategory: data.priceCategory.toUpperCase(),
            preparationTime: { minutes: data.preparationMinutes },
            openingHours: {
                schedule: {
                    MONDAY: data.monday || "CLOSED",
                    TUESDAY: data.tuesday || "CLOSED",
                    WEDNESDAY: data.wednesday || "CLOSED",
                    THURSDAY: data.thursday || "CLOSED",
                    FRIDAY: data.friday || "CLOSED",
                    SATURDAY: data.saturday || "CLOSED",
                    SUNDAY: data.sunday || "CLOSED",
                },
            },
        };

        setLoading(true);
        createRestaurant.mutate(payload, {
            onSuccess: () => {
                alert("✅ Restaurant created successfully!");
                reset();
                navigate("/owner/dashboard");
            },
            onError: (error: any) => {
                alert("❌ Failed: " + (error.response?.data?.message || error.message));
            },
            onSettled: () => setLoading(false),
        });
    };

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar/>

            <main className="flex-1 container mx-auto px-4 py-12">
                <div className="max-w-2xl mx-auto">
                    <div className="mb-8">
                        <h1 className="text-4xl font-serif font-bold mb-2">Create Your Restaurant</h1>
                        <p className="text-muted-foreground">
                            Fill in the details below to set up your restaurant profile on Keep Dishes Going.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        {/* Restaurant Name */}
                        <div>
                            <label className="flex items-center gap-2 text-sm font-medium mb-2">
                                <ChefHat className="h-4 w-4"/>
                                Restaurant Name
                            </label>
                            <input
                                {...register("name", {required: "Name is required"})}
                                type="text"
                                placeholder="La Bella Cucina"
                                className="w-full px-4 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                            />
                            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
                        </div>

                        {/* Address Fields */}
                        <label className="flex items-center gap-2 text-sm font-medium mb-2">
                            <MapPin className="h-4 w-4"/>
                            Address
                        </label>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="flex items-center gap-2 text-sm font-medium mb-2">Street</label>
                                <input {...register("street", {required: "Street is required"})}
                                       className="w-full px-2 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"/>
                            </div>
                            <div>
                                <label className="flex items-center gap-2 text-sm font-medium mb-2">Number</label>
                                <input {...register("number", {required: "Number is required"})}
                                       className="w-full px-2 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"/>
                            </div>
                            <div>
                                <label className="flex items-center gap-2 text-sm font-medium mb-2">Postal Code</label>
                                <input {...register("postalCode", {required: "Postal code is required"})}
                                       className="w-full px-2 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"/>
                            </div>
                            <div>
                                <label className="flex items-center gap-2 text-sm font-medium mb-2">City</label>
                                <input {...register("city", {required: "City is required"})}
                                       className="w-full px-2 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"/>
                            </div>
                        </div>

                        {/* Contact Email */}
                        <div>
                            <label className="flex items-center gap-2 text-sm font-medium mb-2">
                                <Mail className="h-4 w-4"/>
                                Contact Email
                            </label>
                            <input
                                {...register("contactEmail", {
                                    required: "Email is required",
                                    pattern: {
                                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                        message: "Invalid email address",
                                    },
                                })}
                                type="email"
                                placeholder="contact@labellacucina.com"
                                className="w-full px-4 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                            />
                            {errors.contactEmail && (
                                <p className="text-red-500 text-sm mt-1">{errors.contactEmail.message}</p>
                            )}
                        </div>

                        {/* Picture URL */}
                        <div>
                            <label className="flex items-center gap-2 text-sm font-medium mb-2">
                                <ImageIcon className="h-4 w-4"/>
                                Picture URL
                            </label>
                            <input
                                {...register("pictureUrl", {
                                    required: "Picture URL is required",
                                    pattern: {
                                        value: /^https?:\/\/.+/,
                                        message: "Must be a valid URL",
                                    },
                                })}
                                type="url"
                                placeholder="https://example.com/restaurant.jpg"
                                className="w-full px-4 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                            />
                            {errors.pictureUrl && (
                                <p className="text-red-500 text-sm mt-1">{errors.pictureUrl.message}</p>
                            )}
                        </div>

                        {/* Cuisine Type */}
                        <div>
                            <label className="flex items-center gap-2 text-sm font-medium mb-2">
                                <Utensils className="h-4 w-4"/>
                                Cuisine Type
                            </label>
                            <select
                                {...register("cuisineType", {required: "Cuisine type is required"})}
                                className="w-full px-4 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                            >
                                <option value="">Select cuisine type</option>
                                <option>Italian</option>
                                <option>French</option>
                                <option>Japanese</option>
                                <option>Indian</option>
                                <option>Belgian</option>
                                <option>Mediterranean</option>
                            </select>
                            {errors.cuisineType && (
                                <p className="text-red-500 text-sm mt-1">{errors.cuisineType.message}</p>
                            )}
                        </div>

                        {/* Price Category */}
                        <div>
                            <label className="flex items-center gap-2 text-sm font-medium mb-2">
                                <span className="text-lg">€</span>
                                Price Category
                            </label>
                            <select
                                {...register("priceCategory", {required: "Price category is required"})}
                                className="w-full px-4 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                            >
                                <option value="">Select price category</option>
                                <option value="CHEAP">€ - Cheap</option>
                                <option value="REGULAR">€€ - Regular</option>
                                <option value="Expensive">€€€ - Expensive</option>
                                <option value="Premium">€€€€ - Premium</option>
                            </select>
                            {errors.priceCategory && (
                                <p className="text-red-500 text-sm mt-1">{errors.priceCategory.message}</p>
                            )}
                        </div>

                        {/* Preparation Time */}
                        <div>
                            <label className="flex items-center gap-2 text-sm font-medium mb-2">
                                <Clock className="h-4 w-4"/>
                                Default Preparation Time (minutes)
                            </label>
                            <input
                                {...register("preparationMinutes", {
                                    required: "Preparation time is required",
                                    valueAsNumber: true,
                                    min: {value: 1, message: "Must be at least 1 minute"},
                                })}
                                type="number"
                                placeholder="30"
                                className="w-full px-2 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                            />
                        </div>

                        {/* Opening Hours */}
                        <div>
                            <label className="flex items-center gap-2 text-sm font-medium mb-2">
                                <Calendar className="h-4 w-4"/>
                                Opening Hours (e.g. 10:00-22:00)
                            </label>
                            {["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"].map((day) => (
                                <div key={day} className="flex items-center justify-between mb-2">
                                    <label className="capitalize w-28">{day}</label>
                                    <input
                                        {...register(day as keyof RestaurantFormData)}
                                        placeholder="e.g. 10:00-22:00 or CLOSED"
                                        className="w-full px-2 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                                    />
                                </div>
                            ))}
                        </div>

                        {/* Submit Button */}
                        <div className="pt-4">
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors disabled:opacity-60"
                            >
                                {loading ? "Creating..." : "Create Restaurant"}
                            </button>
                        </div>
                    </form>
                </div>
            </main>

            <Footer/>
        </div>
    );
}
