import { ComparisonSection } from "../components/home/ComparisonSection";
import { FeaturesSection } from "../components/home/FeaturesSection";
import { FinalCTASection } from "../components/home/FinalCTASection";
import { HeroSection } from "../components/home/HeroSection";
import { HowItWorksSection } from "../components/home/HowItWorksSection";
import { LiveDemoSection } from "../components/home/LiveDemoSection";
import { MadeForEveryBusinessSection } from "../components/home/MadeForEveryBusinessSection";
import { PosterGallerySection } from "../components/home/PosterGallerySection";
import { WhyEbrandixSection } from "../components/home/WhyEbrandixSection";
import { Footer } from "../components/layout/Footer";
import { Navbar } from "../components/layout/Navbar";


export default function Home() {
  return (
    <div className="min-h-screen bg-[#0F172A] text-white overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <PosterGallerySection />
      <HowItWorksSection />
      <MadeForEveryBusinessSection />
      <WhyEbrandixSection />
      <FinalCTASection />
      <Footer />
    </div>
  );
}
