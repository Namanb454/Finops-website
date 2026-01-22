import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import ProblemSection from "./components/ProblemSection";
import ViduraSection from "./components/ViduraSection";
import ObservabilityDomainsSection from "./components/ObservabilityDomainsSection";
import ProductShowcase from "./components/ProductShowcase";
import KPISection from "./components/KPISection";
import AgentMonitoring from "./components/AgentMonitoring";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* 1. Hero - The Promise */}
        <HeroSection />

        {/* 2. Problem - Why they need this */}
        <ProblemSection />

        {/* 3. Vidura AI - The Intelligence Layer (Dark) */}
        <ViduraSection />

        {/* 4. Data Ingestion - How it works */}
        <ObservabilityDomainsSection />

        {/* 5. Dashboard - See it in action */}
        <ProductShowcase />

        {/* 6. Monitoring - Track Results */}
        <KPISection />

        {/* 7. Automation - AI Takes Action */}
        <AgentMonitoring />

        {/* 8. CTA - Get Started */}
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
