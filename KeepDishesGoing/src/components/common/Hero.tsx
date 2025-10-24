import {ChefHat, Users} from "lucide-react"
import {Link} from "react-router"

export default function Hero() {
    return (
        <section className="container mx-auto px-4 py-20 md:py-32">
            <div className="max-w-4xl mx-auto text-center space-y-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-sm font-medium">
                    <span className="h-2 w-2 rounded-full bg-accent animate-pulse"/>
                    Connecting fine dining with discerning customers
                </div>

                <h1 className="text-5xl md:text-7xl font-serif font-bold tracking-tight text-balance">
                    Curated dining experiences, delivered
                </h1>

                <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-2xl mx-auto text-pretty">
                    Keep Dishes Going brings together exceptional restaurants and customers who appreciate quality.
                    Fast, clear,
                    and reliable from menu to doorstep.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-10">
                    {/* Customer Button */}
                    <Link
                        to="/restaurants"
                        className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-primary text-primary-foreground text-lg font-medium px-8 py-6 h-auto shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                    >
                        <Users className="h-5 w-5 transition-transform group-hover:scale-110"/>
                        Continue as Customer
                    </Link>

                    {/* Owner Button */}
                    <Link
                        to="/owner/dashboard"
                        className="group inline-flex items-center justify-center gap-2 rounded-2xl border border-primary/30 bg-transparent text-primary text-lg font-medium px-8 py-6 h-auto hover:bg-primary/10 hover:border-primary transition-all hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                    >
                        <ChefHat className="h-5 w-5 transition-transform group-hover:scale-110 "/>
                        Continue as Owner

                    </Link>
                </div>
            </div>
        </section>
    )
}