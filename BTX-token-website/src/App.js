import "@/App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from 'sonner';
import RouteChangeHandler from "./components/RouteChangeHandler";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Utility from "./components/Utility";
import Roadmap from "./components/Roadmap";
import Tokenomics from "./components/Tokenomics";
import Whitepaper from "./components/Whitepaper";
import HowToBuy from "./components/HowToBuy";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import WhitepaperPage from "./pages/WhitepaperPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import TermsPage from "./pages/TermsPage";
import MarketsPage from "./pages/MarketsPage";
import TradePage from "./pages/TradePage";

const PageShell = ({ children, testId }) => (
  <div className="min-h-screen theme-page noise-overlay transition-colors duration-300" data-testid={testId}>
    {children}
  </div>
);

const LandingPage = () => {
  return (
    <PageShell testId="landing-page">
      <Navbar />
      <Hero />
      <Stats />
      <Utility />
      <Roadmap />
      <Tokenomics />
      <Whitepaper />
      <HowToBuy />
      <FAQ />
      <Footer />
    </PageShell>
  );
};

const AppRoutes = () => {
  const location = useLocation();

  return (
    <>
      <RouteChangeHandler />
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/whitepaper" element={<WhitepaperPage />} />
        <Route path="/privacy" element={<PrivacyPolicyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/markets" element={<MarketsPage />} />
        <Route path="/trade" element={<TradePage />} />
        <Route path="/trade/:symbol" element={<TradePage />} />
      </Routes>
    </>
  );
};

function App() {
  return (
    <div className="App">
      <Toaster richColors closeButton position="top-center" />
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </div>
  );
}

export default App;
