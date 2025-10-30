import { useForm } from "react-hook-form";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import { useCreateRestaurant } from "../hooks/restaurant/owner/useCreateRestaurant.ts";
import type { RestaurantCreateDto } from "../model/restaurant";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import RestaurantFormHeader from "../components/restaurant/owner/create/RestaurantFormHeader";
import AddressSection from "../components/restaurant/owner/create/AddressSection";
import RestaurantDetailsSection from "../components/restaurant/owner/create/RestaurantDetailsSection";
import OpeningHoursSection from "../components/restaurant/owner/create/OpeningHoursSection";
import SubmitButton from "../components/restaurant/owner/create/SubmitButton";
import BasicInfoSection from "../components/restaurant/owner/create/BasicInfoSession.tsx";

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
    const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<RestaurantFormData>();
    const createRestaurant = useCreateRestaurant();
    const navigate = useNavigate();

    // Handle form submission and API call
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

        createRestaurant.mutate(payload, {
            onSuccess: () => {
                toast.success("Restaurant created successfully!");
                reset();
                navigate("/owner/dashboard");
            },
            onError: (error: any) => {
                toast.error(error.response?.data?.message || error.message || "Failed to create restaurant");
            },
        });
    };

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar />

            <main className="flex-1 container mx-auto px-4 py-12">
                <div className="max-w-2xl mx-auto">
                    <RestaurantFormHeader />

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        {/* Basic restaurant information */}
                        <BasicInfoSection register={register} errors={errors} />

                        {/* Address fields */}
                        <AddressSection register={register} errors={errors} />

                        {/* Restaurant details (cuisine, price, prep time) */}
                        <RestaurantDetailsSection register={register} errors={errors} />

                        {/* Opening hours schedule */}
                        <OpeningHoursSection register={register} />

                        {/* Submit button */}
                        <SubmitButton loading={isSubmitting || createRestaurant.isPending} />
                    </form>
                </div>
            </main>

            <Footer />
        </div>
    );
}