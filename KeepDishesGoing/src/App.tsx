import './App.css'
import HomePage from "./pages/HomePage.tsx";
import RestaurantsPage from "./pages/RestaurantsPage.tsx";
import {BrowserRouter, Route, Routes} from "react-router";
import RestaurantPage from "./pages/RestaurantPage.tsx";
import CreateRestaurantPage from "./pages/CreateRestaurant.tsx";

function App() {

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<HomePage/>}/>
                <Route path="/restaurants" element={<RestaurantsPage/>}/>
                <Route path="/restaurant" element={<RestaurantPage/>}/>
                <Route path="/restaurant/create" element={<CreateRestaurantPage/>}/>
            </Routes>
        </BrowserRouter>
    )
}

export default App
