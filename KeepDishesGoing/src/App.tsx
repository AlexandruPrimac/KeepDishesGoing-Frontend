import './App.css'
import HomePage from "./pages/HomePage.tsx";
import RestaurantsForClientsPage from "./pages/RestaurantsForClientsPage.tsx";
import {BrowserRouter, Route, Routes} from "react-router";
import RestaurantPage from "./pages/RestaurantPage.tsx";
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

const queryClient = new QueryClient()

function App() {

    return (
        <QueryClientProvider client={queryClient}>
            <SecurityContextProvider>
                <BrowserRouter>
                    <Routes>
                        <Route path="/" element={<HomePage/>}/>
                        <Route path="/restaurants" element={<RestaurantsForClientsPage/>}/>
                        <Route path="/restaurant/:id" element={<RestaurantPage/>}/>
                        <Route path="/restaurant/create" element={<RouteGuard><CreateRestaurantPage/></RouteGuard>}/>
                        <Route path="/owner/dashboard" element={<RouteGuard><OwnerDashboardPage/></RouteGuard>}/>
                        <Route path="/owner/menu/:id" element={<RouteGuard><ManageMenuPage/></RouteGuard>}/>
                        <Route path="/owner/restaurants/:id/dishes/:dishId/edit"
                               element={<RouteGuard><EditDishPage/></RouteGuard>}/>
                        <Route path="/basket" element={<BasketPage/>}/>
                        <Route path="/checkout" element={<CheckoutPage/>}/>
                    </Routes>
                    <Toaster position="top-right" richColors closeButton/>
                </BrowserRouter>
            </SecurityContextProvider>
        </QueryClientProvider>
    )
}

export default App
