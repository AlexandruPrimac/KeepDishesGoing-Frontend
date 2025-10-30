// pages/BasketPage.tsx
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import {useBasket} from "../hooks/basket/useBasket";
import {useNavigate} from "react-router-dom";
import BasketItem from "../components/basket/BasketItem";
import BasketSummary from "../components/basket/BasketSummary";
import EmptyBasket from "../components/basket/EmptyBasket";
import LoadingState from "../components/common/LoadingState.tsx";

export default function BasketPage() {
    const {basket, isLoading, clearBasket, removeDish} = useBasket();
    const navigate = useNavigate();

    // Show loading state while fetching basket data
    if (isLoading) {
        return (
            <div className="min-h-screen flex flex-col">
                <Navbar/>
                <LoadingState message="Loading your basket..."/>
                <Footer/>
            </div>
        );
    }

    // Show empty state if basket has no items
    if (!basket || !basket.items?.length) {
        return (
            <div className="min-h-screen flex flex-col">
                <Navbar/>
                <EmptyBasket/>
                <Footer/>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar/>

            <main className="flex-grow container mx-auto px-4 py-8">
                <h1 className="text-3xl font-serif font-bold mb-6">Your Basket</h1>

                {/* List of basket items */}
                <div className="space-y-4">
                    {basket.items.map((item) => (
                        <BasketItem
                            key={item.dishId}
                            item={item}
                            onRemove={removeDish}
                        />
                    ))}
                </div>

                {/* Basket total and action buttons */}
                <BasketSummary
                    totalPrice={basket.totalPrice}
                    onClear={clearBasket}
                    onCheckout={() => navigate("/checkout")}
                />
            </main>

            <Footer/>
        </div>
    );
}