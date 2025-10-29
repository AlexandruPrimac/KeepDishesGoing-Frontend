import { XCircle } from "lucide-react";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import { Link } from "react-router-dom";

export default function PaymentCancelPage() {
    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar />

            <main className="flex flex-col items-center justify-center flex-grow px-4 text-center">
                <XCircle className="text-red-500 w-16 h-16 mb-4" />
                <h1 className="text-3xl font-serif font-bold mb-2">Payment Canceled</h1>
                <p className="text-muted-foreground mb-6 max-w-md">
                    Your payment was canceled. No charges were made to your account.
                </p>

                <div className="flex gap-4">
                    <Link
                        to="/basket"
                        className="bg-gray-200 text-gray-700 px-6 py-2 rounded-md hover:bg-gray-300 transition"
                    >
                        Return to Basket
                    </Link>
                    <Link
                        to="/restaurants"
                        className="bg-primary text-white px-6 py-2 rounded-md font-medium hover:bg-primary/90 transition"
                    >
                        Continue Browsing
                    </Link>
                </div>
            </main>

            <Footer />
        </div>
    );
}
