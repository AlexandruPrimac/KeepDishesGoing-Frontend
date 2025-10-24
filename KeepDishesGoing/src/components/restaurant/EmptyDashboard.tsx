import {ChefHat, Plus} from "lucide-react";
import {Link} from "react-router";
import Navbar from "../pageEssentials/Navbar.tsx";
import Footer from "../pageEssentials/Footer.tsx";

export default function EmptyDashboard() {
    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar/>
            <main className="flex-1 container mx-auto px-4 py-16">
                <div className="max-w-2xl mx-auto text-center">
                    <div className="mb-8">
                        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-muted mb-6">
                            <ChefHat className="h-10 w-10 text-muted-foreground"/>
                        </div>
                        <h1 className="text-4xl font-serif font-bold mb-4">
                            Welcome to Your Dashboard
                        </h1>
                        <p className="text-lg text-muted-foreground mb-8">
                            You don’t have a restaurant yet. To start managing your menu and orders,
                            please create your restaurant profile.
                        </p>
                    </div>

                    <Link
                        to="/restaurant/create"
                        className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-medium hover:bg-primary/90 transition-colors text-lg"
                    >
                        <Plus className="h-5 w-5"/>
                        Create Your Restaurant
                    </Link>
                </div>
            </main>
            <Footer/>
        </div>
    );
}
