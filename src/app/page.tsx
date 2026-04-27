import Header from "@/components/header/Header";
import Hero from "@/components/home/Hero";
import PromoSplitSection from "@/components/home/PromoSplitSection";
import AboutSection from "@/components/home/AboutSection";
import DirectorMessage from "@/components/home/DirectorMessage";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import StatsSection from "@/components/home/StatsSection";
// import FacilitiesSection from "@/components/home/FacilitiesSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import MediaShowcase from "@/components/home/MediaShowcase";
import Footer from "@/components/footer/Footer";



export default function HomePage() {
  return (
    <main>
      <Header />
      <Hero />
      <PromoSplitSection />
      <AboutSection />
      
      <StatsSection />
      <DirectorMessage />
      <WhyChooseUs />
      {/* <FacilitiesSection /> */}
       <TestimonialsSection />
       <MediaShowcase />
        <Footer />
    </main>
  );
}