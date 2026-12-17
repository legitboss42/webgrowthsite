import AiSetupHero from "@/components/aiSetup/AiSetupHero";
import StartersSection from "@/components/aiSetup/StartersSection";
import ArchitectureSection from "@/components/aiSetup/ArchitectureSection";
import CompareSection from "@/components/aiSetup/CompareSection";
import TracksSection from "@/components/aiSetup/TracksSection";
import SafeguardsSection from "@/components/aiSetup/SafeguardsSection";
import RoadmapSection from "@/components/aiSetup/RoadmapSection";
import EvidenceSection from "@/components/aiSetup/EvidenceSection";
import AiSetupFaq from "@/components/aiSetup/AiSetupFaq";
import { aiSetupFaqs } from "@/lib/ai-setup-faqs";
import FinalCta from "@/components/aiSetup/FinalCta";
import StructuredData from "@/components/StructuredData";
import SectionReveals from "@/components/home/SectionReveals";
import IslandTilt from "@/components/home/IslandTilt";
import { buildBreadcrumbSchema, buildFaqSchema, buildPageMetadata } from "@/lib/seo";

const PAGE_PATH = "/services/ai-setup-for-businesses/";

export const metadata = buildPageMetadata({
  title: "AI Setup for Businesses | Practical AI Automation | Web Growth",
  description:
    "Practical AI setup for small and growing businesses. Start with one bottleneck: WhatsApp replies, 24/7 bookings, inbox triage, and CRM follow-ups with human approval built in.",
  path: PAGE_PATH,
  keywords: [
    "ai setup for small business",
    "practical ai automation for business",
    "whatsapp ai automation setup",
    "ai booking assistant for business",
    "ai inbox triage setup",
    "crm follow up automation",
    "human in the loop ai automation",
    "ai readiness review",
    "ai automation for clinics",
    "ai implementation service",
    "small business ai consultant",
    "ai workflow setup service",
  ],
});

const schemas = [
  buildFaqSchema(aiSetupFaqs, PAGE_PATH),
  buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services/" },
    { name: "AI Setup for Businesses", path: PAGE_PATH },
  ]),
].filter((schema): schema is NonNullable<typeof schema> => schema !== null);

export default function Page() {
  return (
    <>
      <StructuredData data={schemas} />
      <SectionReveals />
      <IslandTilt />
      <AiSetupHero />
      <StartersSection />
      <ArchitectureSection />
      <CompareSection />
      <TracksSection />
      <SafeguardsSection />
      <RoadmapSection />
      <EvidenceSection />
      <AiSetupFaq />
      <FinalCta />
    </>
  );
}