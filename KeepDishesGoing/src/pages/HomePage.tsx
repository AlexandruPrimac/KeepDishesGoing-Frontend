import Navbar from "../components/common/Navbar.tsx";
import Hero from "../components/common/Hero.tsx";
import Footer from "../components/common/Footer.tsx";
import Features from "../components/homePage/Features.tsx";
import HowItWorks from "../components/homePage/HowItWorks.tsx";
import About from "../components/homePage/About.tsx";
import CTA from "../components/homePage/CTA.tsx";

/**
 * HomePage - Landing page for Keep Dishes Going.
 * Combines hero, features, how-it-works, about, and call-to-action sections.
 */
export default function HomePage() {
    return (
        <div className="min-h-screen">
            <Navbar/>
            <Hero/>
            <Features/>
            <HowItWorks/>
            <About/>
            <CTA/>
            <Footer/>
        </div>
    );
}
