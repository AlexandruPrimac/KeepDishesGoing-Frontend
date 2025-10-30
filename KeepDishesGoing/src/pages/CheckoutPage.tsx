// pages/CheckoutPage.tsx
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import { useBasket } from "../hooks/basket/useBasket";
import { useBasketValidation } from "../hooks/basket/useBasketValidation";
import { checkoutBasket } from "../services/checkoutService";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { useEffect } from "react";
import { usePaymentSession } from "../hooks/payment/usePaymentSession";
import { useForm } from "react-hook-form";
import EmptyBasket from "../components/basket/EmptyBasket";
import CheckoutHeader from "../components/checkout/CheckoutHeader";
import OrderSummary from "../components/checkout/OrderSummary";
import CustomerInfoForm from "../components/checkout/CustomerInfoForm";
import CheckoutButton from "../components/checkout/CheckoutButton";

type CustomerInfo = {
    customerName: string;
    address: string;
    phoneNumber: string;
    email: string;
};

export default function CheckoutPage() {
    const { basket } = useBasket();
    const { data: validation, refetch, isFetching } = useBasketValidation(true);
    const checkoutMutation = useMutation({ mutationFn: checkoutBasket });
    const paymentSession = usePaymentSession();

    const { register, handleSubmit, formState: { errors, isValid } } = useForm<CustomerInfo>({
        mode: "onChange", // Validate on change for real-time feedback
    });

    // Auto-toast when basket becomes invalid (reactive feedback)
    useEffect(() => {
        if (validation && !validation.valid) {
            toast.error(validation.message ?? "Some dishes are no longer available.");
        }
    }, [validation]);

    // Handle the checkout and payment process
    const onSubmit = async (formData: CustomerInfo) => {
        // Revalidate basket before proceeding
        const result = await refetch();
        if (!result.data?.valid) {
            toast.error(result.data?.message ?? "Some dishes are no longer available.");
            return;
        }

        try {
            // Create order and capture order ID
            const orderResponse = await checkoutMutation.mutateAsync(formData);
            console.log("Order Response:", orderResponse);
            const orderId = orderResponse.orderId;

            if (!orderId) throw new Error("Order ID missing after checkout");
            console.log("Using orderId for payment:", orderId);

            // Start payment session and redirect to Stripe
            const { url } = await paymentSession.mutateAsync(orderId);
            window.location.href = url;
        } catch (err) {
            toast.error("Checkout or payment failed. Please try again.");
        }
    };

    // Show empty basket state
    if (!basket || basket.items.length === 0) {
        return (
            <div className="min-h-screen flex flex-col">
                <Navbar />
                <EmptyBasket/>
                <Footer />
            </div>
        );
    }

    const total = basket.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar />

            <main className="flex-grow container mx-auto px-4 py-10 max-w-3xl">
                <CheckoutHeader />

                {/* Order summary section */}
                <OrderSummary items={basket.items} total={total} />

                {/* Customer information form */}
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <CustomerInfoForm register={register} errors={errors} />

                    {/* Checkout button */}
                    <CheckoutButton
                        disabled={!isValid || isFetching || checkoutMutation.isPending || !validation?.valid}
                        isValidating={isFetching}
                        isProcessing={checkoutMutation.isPending}
                        isValid={validation?.valid ?? false}
                    />
                </form>
            </main>

            <Footer />
        </div>
    );
}