import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero/Hero";
import Products from "@/components/sections/Products/Products";
import WhySirik from "@/components/sections/WhySirik/WhySirik";
import Ingredients from "@/components/sections/Ingredients/Ingredients";
import Testimonials from "@/components/sections/Testimonials/Testimonials";
import CTA from "@/components/sections/CTA/CTA";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Products />
      <WhySirik />
      <Ingredients />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
