import AboutHero from "@/components/about/AboutHero";
import ArticlesSection from "@/components/about/ArticlesSection";
import FounderSection from "@/components/about/FounderSection";
import StandardsSection from "@/components/about/StandardsSection";
import ProcessSection from "@/components/about/ProcessSection";
import StructuredData from "@/components/StructuredData";
import SectionReveals from "@/components/home/SectionReveals";
import IslandTilt from "@/components/home/IslandTilt";
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  buildProfessionalServiceSchema,
} from "@/lib/seo";

const PAGE_PATH = "/about/";

const pageDescription =
  "Web Growth is led by Victorious for business owners who need their website and automation systems to do real commercial work. No template theatre. No AI hype. Every build connects positioning, SEO, speed, and workflow logic around measurable decisions.";

export const metadata = buildPageMetadata({
  title: "About Web Growth | Website Growth Platform",
  description: pageDescription,
  path: PAGE_PATH,
  keywords: [
    "about web growth",
    "founder-led web design and business AI studio",
    "victorious",
    "website growth platform",
    "premium website strategy",
    "website redesign and seo support",
  ],
  image: "/images/about/about-hero.webp",
});

/* Breadcrumb plus the legacy ProfessionalService WebPage schema carried over
   from the previous about page so existing schema coverage does not drop. */
const schemas = [
  buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "About", path: PAGE_PATH },
  ]),
  buildProfessionalServiceSchema(PAGE_PATH, pageDescription),
].filter((schema): schema is NonNullable<typeof schema> => schema !== null);

export default function AboutPage() {
  return (
    <>
      <StructuredData data={schemas} />
      <SectionReveals />
      <IslandTilt />
      <AboutHero />
      <ArticlesSection />
      <FounderSection />
      <StandardsSection />
      <ProcessSection />
    </>
  );
}