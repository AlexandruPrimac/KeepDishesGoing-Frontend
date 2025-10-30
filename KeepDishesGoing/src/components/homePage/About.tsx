import { HashLink } from "react-router-hash-link";

/**
 * About section - describes the mission and philosophy behind Keep Dishes Going.
 */
export default function About() {
    return (
        <section id="about" className="bg-secondary/40 py-20 md:py-32 text-center">
            <div className="container mx-auto px-4 max-w-4xl space-y-6">
                <h2 className="text-3xl md:text-5xl font-serif font-bold">About Keep Dishes Going</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                    Keep Dishes Going is a curated fine-dining delivery platform that bridges restaurants
                    and food lovers through simplicity, quality, and precision. We believe that food delivery
                    should feel as refined as dining in — and that every dish deserves to shine.
                </p>
                <HashLink smooth to="/#features" className="text-primary font-medium hover:underline">
                    Discover our key features
                </HashLink>
            </div>
        </section>
    );
}
