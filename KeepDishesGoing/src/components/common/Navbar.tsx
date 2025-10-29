import {ListOrdered, LogIn, LogOut, ShoppingCart, Utensils} from "lucide-react"
import {HashLink} from "react-router-hash-link"
import {Link} from "react-router";
import {keycloak} from "../../context/SecurityContextProvider.tsx";
import SecurityContext from "../../context/SecurityContext.ts";
import {useContext} from "react";
import {useBasket} from "../../hooks/basket/useBasket.ts";

export default function Navbar() {
    const {isAuthenticated, login} = useContext(SecurityContext);

    const { items } = useBasket(); // useBasket gives us all basket items
    const itemCount = items?.length ?? 0; // derive item count here

    function handleLogout() {
        keycloak.logout({redirectUri: window.location.origin});
    }

    return (
        <header
            className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
            <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                {/* Logo */}
                <Link to="/">
                    <div className="flex items-center gap-2">
                        <Utensils className="h-8 w-8"/>
                        <span className="text-2xl font-serif font-semibold tracking-tight">
              Keep Dishes Going
            </span>
                    </div>
                </Link>

                {/* Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                    <HashLink
                        smooth
                        to="/#features"
                        className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                    >
                        Features
                    </HashLink>

                    <HashLink
                        smooth
                        to="/#how-it-works"
                        className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                    >
                        How It Works
                    </HashLink>

                    <HashLink
                        smooth
                        to="/#about"
                        className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                    >
                        About
                    </HashLink>


                    {/* Auth Button */}
                    {!isAuthenticated() ? (
                        <button
                            onClick={login}
                            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-md font-medium hover:bg-primary/90 transition-colors"
                        >
                            <LogIn className="h-4 w-4"/>
                            Log In
                        </button>
                    ) : (
                        <button
                            onClick={handleLogout}
                            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-md font-medium hover:bg-primary/90 transition-colors"
                        >
                            <LogOut className="h-4 w-4"/>
                            Log Out
                        </button>
                    )}

                    {/* 🧺 Basket Icon */}
                    <Link
                        to="/basket"
                        className="relative flex items-center text-gray-700 hover:text-primary transition-colors"
                    >
                        <ShoppingCart className="h-6 w-6"/>
                        {itemCount > 0 && (
                            <span
                                className="absolute -top-2 -right-2 bg-primary text-white text-xs font-semibold rounded-full w-5 h-5 flex items-center justify-center"
                            >
                        {itemCount}
                        </span>
                        )}
                    </Link>

                    {/* 🧺 My orders Icon */}
                    <Link
                        to="/orders"
                        className="relative flex items-center text-gray-700 hover:text-primary transition-colors"
                    >
                        <ListOrdered  className="h-6 w-6"/>
                        My Orders
                        {itemCount > 0 && (
                            <span
                                className="absolute -top-2 -right-2 bg-primary text-white text-xs font-semibold rounded-full w-5 h-5 flex items-center justify-center"
                            >
                        {itemCount}
                        </span>
                        )}
                    </Link>

                </nav>
            </div>
        </header>
    );
}

