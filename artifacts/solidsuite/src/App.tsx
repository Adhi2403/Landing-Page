import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";

import Home from "@/pages/Home";
import HRMS from "@/pages/products/HRMS";
import AssetManagement from "@/pages/products/AssetManagement";
import Helpdesk from "@/pages/products/Helpdesk";
import FoodVoting from "@/pages/products/FoodVoting";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/products/hrms" component={HRMS} />
      <Route path="/products/asset-management" component={AssetManagement} />
      <Route path="/products/helpdesk" component={Helpdesk} />
      <Route path="/products/food-voting" component={FoodVoting} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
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
