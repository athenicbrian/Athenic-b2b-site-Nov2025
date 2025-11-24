import Image from "next/image";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StatsSection from "./components/StatsSection";
import FeaturesSection from "./components/FeaturesSection";
import SolutionsSection from "./components/SolutionsSection";
import WhyChooseUs from "./components/WhyChooseUs";
import FeatureBlocks from "./components/FeatureBlocks";
import Testimonials from "./components/Testimonials";
import CollaborationSection from "./components/CollaborationSection";
import ValuesSection from "./components/ValuesSection";
import TeamSection from "./components/TeamSection";
import CareersCTA from "./components/CareersCTA";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="athenic-original">
      <Navbar />
      <Hero />
      <StatsSection />
      <FeaturesSection />
      <SolutionsSection />
      <WhyChooseUs />
      <FeatureBlocks />
      <Testimonials />
      <CollaborationSection />
      <ValuesSection />
      <TeamSection />
      <CareersCTA />
      <FinalCTA />
      <Footer />
    </main>
  );
}

