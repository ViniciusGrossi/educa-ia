import { GlobalLayout } from "@/components/layout/GlobalLayout";
import { Hero } from "@/components/sections/Hero";
import { ProductivitySimulator } from "@/components/sections/ProductivitySimulator";
import { TierShowcase } from "@/components/sections/TierShowcase";
import { ToolsExplorer } from "@/components/sections/ToolsExplorer";
import { ImpactMetrics } from "@/components/sections/ImpactMetrics";
import { DirectorCTA } from "@/components/sections/DirectorCTA";
import { CallToAction } from "@/components/sections/CallToAction";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <GlobalLayout>
      <Hero />
      <TierShowcase />
      <ImpactMetrics />
      <ToolsExplorer isHomePage={true} />
      <ProductivitySimulator />
      <DirectorCTA />
      <CallToAction />
      <Footer />
    </GlobalLayout>
  );
}
