import './App.css'
import HomePage from "./pages/HomePage.tsx";
import RestaurantsForClientsPage from "./pages/RestaurantsForClientsPage.tsx";
import {BrowserRouter, Route, Routes} from "react-router";
import RestaurantClientPage from "./pages/RestaurantClientPage.tsx";
import CreateRestaurantPage from "./pages/CreateRestaurantPage.tsx";
import SecurityContextProvider from "./context/SecurityContextProvider.tsx";
import {RouteGuard} from "./components/routeGuard/RouteGuard.tsx";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import OwnerDashboardPage from "./pages/OwnerDashboardPage.tsx";
import ManageMenuPage from "./pages/ManageMenuPage.tsx";
import EditDishPage from "./pages/EditDishPage.tsx";
import {Toaster} from "sonner";
import BasketPage from "./pages/BasketPage.tsx";
import CheckoutPage from "./pages/CheckoutPage.tsx";
import PaymentSuccessPage from "./pages/PaymentSuccessPage.tsx";
import PaymentCancelPage from "./pages/PaymentCancelPage.tsx";
import TrackOrderPage from "./pages/TrackOrderPage.tsx";
import OrdersClientPage from "./pages/OrdersClientPage.tsx";
import OrdersOwnerPage from "./pages/OrdersOwnerPage.tsx";

const queryClient = new QueryClient()

function App() {

    return (
        <QueryClientProvider client={queryClient}>
            <SecurityContextProvider>
                <BrowserRouter>
                    <Routes>
                        <Route path="/" element={<HomePage/>}/>
                        <Route path="/restaurants" element={<RestaurantsForClientsPage/>}/>
                        <Route path="/restaurant/:id" element={<RestaurantClientPage/>}/>
                        <Route path="/restaurant/create" element={<RouteGuard><CreateRestaurantPage/></RouteGuard>}/>
                        <Route path="/owner/dashboard" element={<RouteGuard><OwnerDashboardPage/></RouteGuard>}/>
                        <Route path="/owner/menu/:id" element={<RouteGuard><ManageMenuPage/></RouteGuard>}/>
                        <Route path="/owner/orders/:id" element={<RouteGuard><OrdersOwnerPage/></RouteGuard>}/>
                        <Route path="/owner/restaurants/:id/dishes/:dishId/edit"
                               element={<RouteGuard><EditDishPage/></RouteGuard>}/>
                        <Route path="/basket" element={<BasketPage/>}/>
                        <Route path="/checkout" element={<CheckoutPage/>}/>
                        <Route path="/success" element={<PaymentSuccessPage/>}/>
                        <Route path="/cancel" element={<PaymentCancelPage/>}/>
                        <Route path="/orders" element={<OrdersClientPage/>}/>
                        <Route path="/orders/:orderId" element={<TrackOrderPage/>}/>
                    </Routes>
                    <Toaster position="top-right" richColors closeButton/>
                </BrowserRouter>
            </SecurityContextProvider>
        </QueryClientProvider>
    )
}

export default App
