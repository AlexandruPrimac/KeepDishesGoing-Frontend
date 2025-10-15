import { useForm } from "react-hook-form"
import Navbar from "../components/Navbar.tsx";
import {Calendar, ChefHat, Clock, ImageIcon, Mail, MapPin, Utensils} from "lucide-react";
import Footer from "../components/Footer.tsx";

type RestaurantFormData = {
    name: string
    address: string
    contactEmail: string
    pictureUrl: string
    cuisineType: string
    priceCategory: string
    preparationTime: number
    openingHours: string
}

export default function CreateRestaurantPage() {
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<RestaurantFormData>({
        defaultValues: {
            name: "",
            address: "",
            contactEmail: "",
            pictureUrl: "",
            cuisineType: "",
            priceCategory: "",
            preparationTime: 30,
            openingHours: "",
        },
    })

    const onSubmit = (data: RestaurantFormData) => {
        console.log("Restaurant data:", data)
        alert("✅ Restaurant created successfully! (Frontend only)")
        reset()
    }

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar />

            <main className="flex-1 container mx-auto px-4 py-12">
                <div className="max-w-2xl mx-auto">
                    <div className="mb-8">
                        <h1 className="text-4xl font-serif font-bold mb-2">
                            Create Your Restaurant
                        </h1>
                        <p className="text-muted-foreground">
                            Fill in the details below to set up your restaurant profile on Keep Dishes Going.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        {/* Restaurant Name */}
                        <div>
                            <label className="flex items-center gap-2 text-sm font-medium mb-2">
                                <ChefHat className="h-4 w-4" />
                                Restaurant Name
                            </label>
                            <input
                                {...register("name", { required: "Name is required" })}
                                type="text"
                                placeholder="La Bella Cucina"
                                className="w-full px-4 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                            />
                            {errors.name && (
                                <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                            )}
                        </div>

                        {/* Address */}
                        <div>
                            <label className="flex items-center gap-2 text-sm font-medium mb-2">
                                <MapPin className="h-4 w-4" />
                                Full Address
                            </label>
                            <input
                                {...register("address", { required: "Address is required" })}
                                type="text"
                                placeholder="123 Main Street, 2000 Antwerp, Belgium"
                                className="w-full px-4 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                            />
                            {errors.address && (
                                <p className="text-red-500 text-sm mt-1">{errors.address.message}</p>
                            )}
                        </div>

                        {/* Contact Email */}
                        <div>
                            <label className="flex items-center gap-2 text-sm font-medium mb-2">
                                <Mail className="h-4 w-4" />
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
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.contactEmail.message}
                                </p>
                            )}
                        </div>

                        {/* Picture URL */}
                        <div>
                            <label className="flex items-center gap-2 text-sm font-medium mb-2">
                                <ImageIcon className="h-4 w-4" />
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
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.pictureUrl.message}
                                </p>
                            )}
                        </div>

                        {/* Cuisine Type */}
                        <div>
                            <label className="flex items-center gap-2 text-sm font-medium mb-2">
                                <Utensils className="h-4 w-4" />
                                Cuisine Type
                            </label>
                            <select
                                {...register("cuisineType", { required: "Cuisine type is required" })}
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
                                {...register("priceCategory", { required: "Price category is required" })}
                                className="w-full px-4 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                            >
                                <option value="">Select price category</option>
                                <option value="€">€ - Cheap</option>
                                <option value="€€">€€ - Regular</option>
                                <option value="€€€">€€€ - Expensive</option>
                                <option value="€€€€">€€€€ - Premium</option>
                            </select>
                            {errors.priceCategory && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.priceCategory.message}
                                </p>
                            )}
                        </div>

                        {/* Preparation Time */}
                        <div>
                            <label className="flex items-center gap-2 text-sm font-medium mb-2">
                                <Clock className="h-4 w-4" />
                                Default Preparation Time (minutes)
                            </label>
                            <input
                                {...register("preparationTime", {
                                    required: "Preparation time is required",
                                    valueAsNumber: true,
                                    min: { value: 1, message: "Must be at least 1 minute" },
                                })}
                                type="number"
                                placeholder="30"
                                className="w-full px-4 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                            />
                            {errors.preparationTime && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.preparationTime.message}
                                </p>
                            )}
                        </div>

                        {/* Opening Hours */}
                        <div>
                            <label className="flex items-center gap-2 text-sm font-medium mb-2">
                                <Calendar className="h-4 w-4" />
                                Opening Hours
                            </label>
                            <textarea
                                {...register("openingHours", { required: "Opening hours are required" })}
                                rows={4}
                                placeholder="Mon-Fri: 11:00-22:00&#10;Sat-Sun: 12:00-23:00"
                                className="w-full px-4 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                            />
                            {errors.openingHours && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.openingHours.message}
                                </p>
                            )}
                        </div>

                        {/* Submit Button */}
                        <div className="pt-4">
                            <button
                                type="submit"
                                className="w-full bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors"
                            >
                                Create Restaurant
                            </button>
                        </div>
                    </form>
                </div>
            </main>

            <Footer />
        </div>
    )
}