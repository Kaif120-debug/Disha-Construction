/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from "motion/react";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { ServicesSection } from "./components/ServicesSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { PricingSection } from "./components/PricingSection";
import { CalculatorSection } from "./components/CalculatorSection";
import { WhyChooseSection } from "./components/WhyChooseSection";
import { JourneySection } from "./components/JourneySection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { FaqSection } from "./components/FaqSection";
import { ContactSection } from "./components/ContactSection";
import { ConnectSection } from "./components/ConnectSection";
import { Footer } from "./components/Footer";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full overflow-x-clip bg-[#F8F6F0] text-[#282828] flex flex-col">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <AboutSection />
          <ServicesSection />
          <ProjectsSection />
          <PricingSection />
          <CalculatorSection />
          <WhyChooseSection />
          <JourneySection />
          <TestimonialsSection />
          <FaqSection />
          <ContactSection />
          <ConnectSection />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
