import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import TrustIndicators from "@/components/sections/TrustIndicators";
import Features from "@/components/sections/Features";
import Benefits from "@/components/sections/Benefits";
import PurchaseWidget from "@/components/sections/PurchaseWidget";
import MobileApp from "@/components/sections/MobileApp";
import Statistics from "@/components/sections/Statistics";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import CTABanner from "@/components/sections/CTABanner";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="min-h-screen" style={{ background: "#030712" }}>
      <Navbar />
      <Hero />
      <TrustIndicators />
      <Features />
      <Benefits />
      <PurchaseWidget />
      <Statistics />
      <MobileApp />
      <Testimonials />
      <FAQ />
      <CTABanner />
      <Footer />
    </div>
  );
}
