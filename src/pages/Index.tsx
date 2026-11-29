
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutMeSection from "@/components/AboutMeSection";
import ServicesSection from "@/components/ServicesSection";
import BenefitsSection from "@/components/BenefitsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ProcessSection from "@/components/ProcessSection";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Header />
      <main>
        <HeroSection />
        <AboutMeSection />
        <ServicesSection />
        <BenefitsSection />
        <TestimonialsSection />
        <ProcessSection />
        <FaqSection />
        <ContactSection />
      </main>
      
      <Footer />
    </div>;
};
export default Index;
