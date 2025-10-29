import { CheckCircle } from "lucide-react";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import { Link } from "react-router-dom";
import {useBasket} from "../hooks/basket/useBasket.ts";
import {useEffect} from "react";


export default function PaymentSuccessPage() {

    const { clearBasket } = useBasket();

    useEffect(() => {
        clearBasket(); // Clear basket after successful payment
    }, []);

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar />

            <main className="flex flex-col items-center justify-center flex-grow px-4 text-center">
                <CheckCircle className="text-green-600 w-16 h-16 mb-4" />
                <h1 className="text-3xl font-serif font-bold mb-2">Payment Successful!</h1>
                <p className="text-muted-foreground mb-6 max-w-md">
                    Thank you for your order. Your payment was successfully processed. You’ll
                    receive a confirmation email shortly.
                </p>

                <Link
                    to="/restaurants"
                    className="bg-primary text-white px-6 py-2 rounded-md font-medium hover:bg-primary/90 transition"
                >
                    Continue Browsing
                </Link>
            </main>

            <Footer />
        </div>
    );
}
