import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navigation from "@/components/navigation";
import Home from "@/pages/home";
import Dashboard from "@/pages/dashboard";
import Orders from "@/pages/orders";
import Tracking from "@/pages/tracking";
import Services from "@/pages/services";
import Reports from "@/pages/reports";
import NotFound from "@/pages/not-found";

function Router() {
  const [location] = useLocation();
  const isHomePage = location === "/";
  
  return (
    <div className="min-h-screen">
      {!isHomePage && <Navigation />}
      <div className={isHomePage ? "" : "bg-muted"}>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/admin" component={Dashboard} />
          <Route path="/admin/orders" component={Orders} />
          <Route path="/tracking" component={Tracking} />
          <Route path="/services" component={Services} />
          <Route path="/admin/reports" component={Reports} />
          <Route component={NotFound} />
        </Switch>
      </div>
    </div>
  );
}</div>

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
