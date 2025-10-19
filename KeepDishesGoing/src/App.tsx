import './App.css'
import HomePage from "./pages/HomePage.tsx";
import RestaurantsPage from "./pages/RestaurantsPage.tsx";
import {BrowserRouter, Route, Routes} from "react-router";
import RestaurantPage from "./pages/RestaurantPage.tsx";
import CreateRestaurantPage from "./pages/CreateRestaurantPage.tsx";
import SecurityContextProvider from "./context/SecurityContextProvider.tsx";
import {SecuredPage} from "./pages/SecuredPage.tsx";
import {PublicPage} from "./pages/PublicPage.tsx";
import {RouteGuard} from "./components/RouteGuard.tsx";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";

const queryClient = new QueryClient()

function App() {

    return (
        <QueryClientProvider client={queryClient}>
        <SecurityContextProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<HomePage/>}/>
                    <Route path="/restaurants" element={<RestaurantsPage/>}/>
                    <Route path="/restaurant" element={<RestaurantPage/>}/>
                    <Route path="/restaurant/create" element={<RouteGuard><CreateRestaurantPage/></RouteGuard>}/>
                    <Route path="/securedPage" element={<RouteGuard><SecuredPage/></RouteGuard>}/>
                    <Route path="/publicpage" element={<PublicPage/>}/>
                </Routes>
            </BrowserRouter>
        </SecurityContextProvider>
        </QueryClientProvider>
    )
}

export default App
