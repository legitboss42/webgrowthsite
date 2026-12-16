import ServicesHero from "@/components/services/ServicesHero";
import ServicesDirectory from "@/components/services/ServicesDirectory";
import ScopeCompare from "@/components/services/ScopeCompare";
import ProcessSection from "@/components/services/ProcessSection";
import ProofSection from "@/components/services/ProofSection";
import AcademyRegions from "@/components/services/AcademyRegions";
import ServicesFaq, { servicesFaqs } from "@/components/services/ServicesFaq";
import ServicesFinalCta from "@/components/services/ServicesFinalCta";
import StructuredData from "@/components/StructuredData";
import SectionReveals from "@/components/home/SectionReveals";
import IslandTilt from "@/components/home/IslandTilt";
import { buildFaqSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Website Growth Services | Web Growth",
  description:
    "Website growth services for businesses that need stronger websites, clearer conversion paths, better SEO foundations, and practical implementation support.",
  path: "/services",
  keywords: [
    "website growth services",
    "business website design service",
    "website redesign service",
    "landing page design service",
    "ecommerce website design service",
    "website speed optimization service",
    "website audit service",
    "seo service for service businesses",
    "analytics tracking setup service",
    "website maintenance service",
    "small business website design",
    "conversion-focused website services",
  ],
});

export default function Page() {
  const faqSchema = buildFaqSchema(servicesFaqs, "/services");

  return (
    <>
      {faqSchema ? <StructuredData data={faqSchema} /> : null}
      <SectionReveals />
      <IslandTilt />
      <ServicesHero />
      <ServicesDirectory />
      <ScopeCompare />
      <ProcessSection />
      <ProofSection />
      <AcademyRegions />
      <ServicesFaq />
      <ServicesFinalCta />
    </>
  );
}