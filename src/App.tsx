
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import CaseStudy from "./pages/CaseStudy";
import BankAppCaseStudy from "./pages/BankAppCaseStudy";
import TransplantCaseStudy from "./pages/TransplantCaseStudy";
import PartnerPortalCaseStudy from "./pages/PartnerPortalCaseStudy";
import EcommerceB2BCaseStudy from "./pages/EcommerceB2BCaseStudy";
import EcommerceManagementCaseStudy from "./pages/EcommerceManagementCaseStudy";
import AIAssistantPage from "./pages/AIAssistant";
import FreelanceServicesPage from "./pages/FreelanceServicesPage";
import AutismAppCaseStudy from "./pages/AutismAppCaseStudy";
import SupplementsAppCaseStudy from "./pages/SupplementsAppCaseStudy";
import SmartglassesStoreCaseStudy from "./pages/SmartglassesStoreCaseStudy";
import RealEstateWebsiteCaseStudy from "./pages/RealEstateWebsiteCaseStudy";
import DigitalAgencyWebsiteCaseStudy from "./pages/DigitalAgencyWebsiteCaseStudy";
import WorkoutAppCaseStudy from "./pages/WorkoutAppCaseStudy";
import TelecomConfigCaseStudy from "./pages/TelecomConfigCaseStudy";
import ScrollToTop from "./components/utils/ScrollToTop";
import { LanguageProvider } from "./contexts/LanguageContext";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <LanguageProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/case-study" element={<CaseStudy />} />
            <Route path="/radio-case-study" element={<CaseStudy />} />
            <Route path="/bank-app-case-study" element={<BankAppCaseStudy />} />
            <Route path="/transplant-case-study" element={<TransplantCaseStudy />} />
            <Route path="/partner-portal-case-study" element={<PartnerPortalCaseStudy />} />
            <Route path="/ecommerce-b2b-case-study" element={<EcommerceB2BCaseStudy />} />
            <Route path="/ecommerce-management-case-study" element={<EcommerceManagementCaseStudy />} />
            <Route path="/pos-system-case-study" element={<CaseStudy />} />
            <Route path="/telecom-config-case-study" element={<TelecomConfigCaseStudy />} />
            <Route path="/ai-assistant" element={<AIAssistantPage />} />
            <Route path="/ai-features" element={<AIAssistantPage />} />
            <Route path="/mobile-code-of-conduct-case-study" element={<CaseStudy />} />
            <Route path="/freelance-services" element={<FreelanceServicesPage />} />
            <Route path="/autism-app-case-study" element={<AutismAppCaseStudy />} />
            <Route path="/supplements-app-case-study" element={<SupplementsAppCaseStudy />} />
            <Route path="/smartglasses-store-case-study" element={<SmartglassesStoreCaseStudy />} />
            <Route path="/realestate-website-case-study" element={<RealEstateWebsiteCaseStudy />} />
            <Route path="/digital-agency-website-case-study" element={<DigitalAgencyWebsiteCaseStudy />} />
            <Route path="/workout-app-case-study" element={<WorkoutAppCaseStudy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </LanguageProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
