"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import WorkplaceLifecycle from "@/components/sections/WorkplaceLifecycle";
import DashboardPreviews from "@/components/sections/DashboardPreviews";
import Features from "@/components/sections/Features";
import ModuleExplorer from "@/components/sections/ModuleExplorer";
import SystemSection from "@/components/sections/SystemSection";
import SecurityCompliance from "@/components/sections/SecurityCompliance";
import Contact from "@/components/sections/Contact";

export default function Home() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <WorkplaceLifecycle />
        <SecurityCompliance />
        <Features />
        <ModuleExplorer />
        <DashboardPreviews />
        <SystemSection />
        <Contact />
      </main>
      {showScrollTop && (
        <button
          type="button"
          aria-label="Go to top"
          onClick={handleScrollTop}
          className="fixed bottom-6 right-6 z-50 inline-flex h-11 w-11 items-center justify-center rounded-full
            border border-border bg-card text-muted-foreground shadow-md
            transition hover:text-foreground hover:shadow-lg dark:bg-card/80 dark:shadow-lg"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
      <Footer />
    </div>
  );
}
