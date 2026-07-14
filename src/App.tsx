import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import IndexTikTok from "./pages/IndexTikTok";
import Questionnaire from "./pages/Questionnaire";
import Payment from "./pages/v2/Payment";
import ThankYou from "./pages/ThankYou";
import NotFound from "./pages/NotFound";
import TermsOfService from "./pages/TermsOfService";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import CCPA from "./pages/CCPA";
import TelehealthConsent from "./pages/TelehealthConsent";
import { QuestionnaireProvider } from "./context/QuestionnaireContext";
import { ProductProvider } from "./context/ProductContext";
import Plans from "./pages/Plans";
import Shipping from "./pages/v2/Shipping";
import { LowStockBannerProvider } from "./components/LowStockBanner";
import QuestionnaireB from "./pages/QuestionnaireB";
import { ProductServerApiProvider } from "./context/ProductServerApiContext";
import PlansTest from "./pages/PlansB";
import PlansB from "./pages/PlansB";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <ProductServerApiProvider>
        <ProductProvider>
          <BrowserRouter>
            <QuestionnaireProvider>
              <LowStockBannerProvider initialMinutes={15}>
                {/* <BrowserRouter basename="/v1"> */}
                <Routes>
                  {window.location.hostname.split('.')[0] !== 'pay' && <><Route path="/" element={<Index />} />
                  <Route path="/get-started" element={<IndexTikTok />} />
                  <Route path="/questionnaire/:step?" element={<Questionnaire />} />
                  <Route path="/questionnaireB/:step?" element={<QuestionnaireB />} />
                  <Route path="/plans" element={<Plans />} />
                  <Route path="/plansB" element={<PlansB />} />
                  <Route path="/shipping" element={<Shipping />} /></>}
                  <Route path="/payment" element={<Payment />} />
                  <Route path="/thank-you" element={<ThankYou />} />
                  {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                  <Route path="*" element={<NotFound />} />
                  <Route path="/termsofservice" element={<TermsOfService />} />
                  <Route path="/privacypolicy" element={<PrivacyPolicy />} />
                  <Route path="/ccpa" element={<CCPA />} />
                  <Route path="/telehealthconsent" element={<TelehealthConsent />} />
                  {/* Post-Billing */}
                  <Route path="/onboarding" element={<Navigate to="/onboarding.html" replace />} />
                </Routes>
              </LowStockBannerProvider>
            </QuestionnaireProvider>
          </BrowserRouter>
        </ProductProvider>
      </ProductServerApiProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
