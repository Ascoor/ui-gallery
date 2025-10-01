import React from 'react';
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "@/contexts/AppContext";
import { LanguageProvider } from "@/contexts/LanguageContext";
import ShowcaseLanding from "./pages/ShowcaseLanding";
import Gallery from "./pages/Gallery";
import Dashboard1 from "./pages/dashboards/Dashboard1";
import Dashboard2 from "./pages/dashboards/Dashboard2";
import Dashboard3 from "./pages/dashboards/Dashboard3";
import Dashboard4 from "./pages/dashboards/Dashboard4";
import Dashboard5 from "./pages/dashboards/Dashboard5";
import Dashboard6 from "./pages/dashboards/Dashboard6";
import Dashboard7 from "./pages/dashboards/Dashboard7";
import Dashboard8 from "./pages/dashboards/Dashboard8";
import Dashboard9 from "./pages/dashboards/Dashboard9";
import Dashboard10 from "./pages/dashboards/Dashboard10";
import DashboardRouter from "./pages/dashboards/DashboardRouter";
import SidebarShowcase from "./pages/navs/SidebarShowcase";
import TopbarShowcase from "./pages/topbars/TopbarShowcase";
import PageShowcase from "./pages/pages/PageShowcase";
import NotFound from "./pages/NotFound";
import "./i18n";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <AppProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<ShowcaseLanding />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/dashboards/:dashboardId" element={<DashboardRouter />} />
              <Route path="/sidebars/:sidebarId" element={<SidebarShowcase />} />
              <Route path="/topbars/:topbarId" element={<TopbarShowcase />} />
              <Route path="/pages/:pageId" element={<PageShowcase />} />
              <Route path="/dashboard-1" element={<Dashboard1 />} />
              <Route path="/dashboard-2" element={<Dashboard2 />} />
              <Route path="/dashboard-3" element={<Dashboard3 />} />
              <Route path="/dashboard-4" element={<Dashboard4 />} />
              <Route path="/dashboard-5" element={<Dashboard5 />} />
              <Route path="/dashboard-6" element={<Dashboard6 />} />
              <Route path="/dashboard-7" element={<Dashboard7 />} />
              <Route path="/dashboard-8" element={<Dashboard8 />} />
              <Route path="/dashboard-9" element={<Dashboard9 />} />
              <Route path="/dashboard-10" element={<Dashboard10 />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </AppProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
