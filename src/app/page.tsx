import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/sections/HeroSection";
import ProductShowcase from "@/sections/ProductShowcase";
import WhyChooseUs from "@/sections/WhyChooseUs";
import PurificationProcess from "@/sections/PurificationProcessSection";
import Testimonials from "@/sections/Testimonials";
import Contact from "@/sections/Contact";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-background relative overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <ProductShowcase />
      <WhyChooseUs />
      <PurificationProcess />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
