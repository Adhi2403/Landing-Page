import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { useEffect } from "react";
import Lenis from "lenis";

import Home from "@/pages/Home";
import ProductUnderConstruction from "@/pages/products/ProductUnderConstruction";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/products/hrms">
        <ProductUnderConstruction title="HRMS" />
      </Route>
      <Route path="/products/visitor-management">
        <ProductUnderConstruction title="Visitor Management" />
      </Route>
      <Route path="/products/seating-arrangement">
        <ProductUnderConstruction title="Seating Arrangement" />
      </Route>
      <Route path="/products/meeting-room">
        <ProductUnderConstruction title="Meeting Room Booking" />
      </Route>
      <Route path="/products/helpdesk">
        <ProductUnderConstruction title="Helpdesk" />
      </Route>
      <Route path="/products/asset-management">
        <ProductUnderConstruction title="Asset Management" />
      </Route>
      <Route path="/products/vendor-management">
        <ProductUnderConstruction title="Vendor Management" />
      </Route>
      <Route path="/products/license-store">
        <ProductUnderConstruction title="License Management" />
      </Route>
      <Route path="/products/project-management">
        <ProductUnderConstruction title="Project Management" />
      </Route>
      <Route path="/products/food-voting">
        <ProductUnderConstruction title="Food Voting" />
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <ThemeProvider defaultTheme="dark" storageKey="solidsuite-theme">
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
