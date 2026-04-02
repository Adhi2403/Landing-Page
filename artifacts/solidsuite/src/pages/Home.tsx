import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import WorkplaceLifecycle from "@/components/sections/WorkplaceLifecycle";
import Features from "@/components/sections/Features";
import ModuleExplorer from "@/components/sections/ModuleExplorer";
import ProductsSection from "@/components/sections/ProductsSection";
import SystemSection from "@/components/sections/SystemSection";
import DashboardPreviews from "@/components/sections/DashboardPreviews";
import CTA from "@/components/sections/CTA";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <WorkplaceLifecycle />
        <Features />
        <ModuleExplorer />
        <ProductsSection />
        <SystemSection />
        <DashboardPreviews />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}