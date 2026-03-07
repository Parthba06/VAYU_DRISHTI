import LiveTicker from "@/components/LiveTicker";
import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import StatsRow from "@/components/landing/StatsRow";
import HowItWorks from "@/components/landing/HowItWorks";
import CarbonCalculator from "@/components/landing/CarbonCalculator";
import ForSections from "@/components/landing/ForSections";
import SDGSection from "@/components/landing/SDGSection";
import Footer from "@/components/landing/Footer";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <LiveTicker />
      <Navbar />
      <HeroSection />
      <StatsRow />
      <HowItWorks />
      <CarbonCalculator />
      <ForSections />
      <SDGSection />
      <Footer />
    </div>
  );
}
