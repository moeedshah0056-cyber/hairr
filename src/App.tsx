import { useState } from "react";
import { MotionConfig } from "motion/react";
import { SERVICES } from "@/data/salonData";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { ServicesSection } from "@/components/ServicesSection";
import { PriceListSection } from "@/components/PriceListSection";
import { GroomPackagesSection } from "@/components/GroomPackagesSection";
import { TransformationSection } from "@/components/TransformationSection";
import { GallerySection } from "@/components/GallerySection";
import { AboutSection } from "@/components/AboutSection";
import { BrandExperienceSection } from "@/components/BrandExperienceSection";
import { BookingSection } from "@/components/BookingSection";
import { LocationContactSection } from "@/components/LocationContactSection";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export function App() {
  const [selectedService, setSelectedService] = useState<string>(
    SERVICES[0].title
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F3ED] text-[#201D19]">
        <Navbar />
        <main>
          <Hero />
          <Marquee />
          <ServicesSection onSelectService={setSelectedService} />
          <PriceListSection />
          <GroomPackagesSection />
          <TransformationSection />
          <GallerySection />
          <AboutSection />
          <BrandExperienceSection />
          <BookingSection selectedService={selectedService} />
          <LocationContactSection />
        </main>
        <Footer onSelectService={setSelectedService} />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}

export default App;
