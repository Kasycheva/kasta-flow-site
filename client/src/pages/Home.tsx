import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { RoiCalculator } from "@/components/sections/RoiCalculator";
import { Support } from "@/components/sections/Support";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-accent selection:text-black">
      <Navbar />
      
      <main>
        <Hero />
        <Services />
        <RoiCalculator />
        <Support />
        <CaseStudies />
        <Faq />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
