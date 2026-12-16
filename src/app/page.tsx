import ObsidianHero from "@/components/home/ObsidianHero";
import StartWithAi from "@/components/home/StartWithAi";
import CompareSlider from "@/components/home/CompareSlider";
import AiSetupHub from "@/components/home/AiSetupHub";
import GrowthSystem from "@/components/home/GrowthSystem";
import ServicesPillars from "@/components/home/ServicesPillars";
import CaseStudies from "@/components/home/CaseStudies";
import ToolShowcase from "@/components/home/ToolShowcase";
import GuidesRegions from "@/components/home/GuidesRegions";
import FaqSection, { homepageFaqs } from "@/components/home/FaqSection";
import FinalCta from "@/components/home/FinalCta";
import StructuredData from "@/components/StructuredData";
import SectionReveals from "@/components/home/SectionReveals";
import IslandTilt from "@/components/home/IslandTilt";
import { buildFaqSchema, buildPageMetadata } from "@/lib/seo";

const pageDescription =
  "Web Growth helps businesses build better websites, improve search visibility, increase enquiries, and monetize with services, tools, and practical guides.";

export const metadata = buildPageMetadata({
  title: "Web Growth | Website Design, SEO & Maintenance Services",
  description: pageDescription,
  path: "/",
  keywords: [
    "website growth platform",
    "website growth academy",
    "website design services",
    "SEO resources",
    "website conversion optimization",
    "AdSense website preparation",
    "free website tools",
    "website growth strategy",
  ],
  image: "/images/hero/Hero-Image-1.webp",
});

export default function Page() {
  const faqSchema = buildFaqSchema(homepageFaqs, "/");

  return (
    <>
      {faqSchema ? <StructuredData data={faqSchema} /> : null}
      <SectionReveals />
      <IslandTilt />
      <ObsidianHero />
      <StartWithAi />
      <CompareSlider />
      <AiSetupHub />
      <GrowthSystem />
      <ServicesPillars />
      <CaseStudies />
      <ToolShowcase />
      <GuidesRegions />
      <FaqSection />
      <FinalCta />
    </>
  );
}