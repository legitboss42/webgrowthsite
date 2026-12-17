import PortfolioHero from "@/components/portfolio/PortfolioHero";
import PortfolioGridSection from "@/components/portfolio/PortfolioGridSection";
import FrameworkSection from "@/components/portfolio/FrameworkSection";
import StructuredData from "@/components/StructuredData";
import SectionReveals from "@/components/home/SectionReveals";
import { portfolioCards } from "@/lib/portfolio-data";
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
} from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

const PAGE_PATH = "/portfolio/";

const pageDescription =
  "Selected Web Growth case studies, in-house platforms, and AI automation workflows with real desktop, tablet, and mobile captures. Transparently labeled client builds and concept previews, with honest proof.";

export const metadata = buildPageMetadata({
  title: "Website Case Studies and AI Workflow Portfolio | Web Growth",
  description: pageDescription,
  path: PAGE_PATH,
  keywords: [
    "business website design case studies",
    "website redesign portfolio",
    "ai automation workflow examples",
    "web development portfolio nigeria",
    "clinic website redesign case study",
  ],
  image: "/images/portfolio/jluxe-cover.webp",
});

/* ItemList of the seven labeled works so crawlers and answer engines see the
   same portfolio the page renders in server HTML. Internal links are made
   absolute; external previews and live sites keep their own hosts. */
const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Web Growth selected case studies, platforms, and AI workflows",
  description: pageDescription,
  itemListElement: portfolioCards.map((card, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: card.title,
    url: card.links[0].external
      ? card.links[0].href
      : `${SITE_URL.replace(/\/+$/, "")}${card.links[0].href}`,
  })),
};

const schemas = [
  buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Case Studies", path: PAGE_PATH },
  ]),
  itemListSchema,
].filter((schema): schema is NonNullable<typeof schema> => schema !== null);

export default function PortfolioPage() {
  return (
    <>
      <StructuredData data={schemas} />
      <SectionReveals />
      <PortfolioHero />
      <PortfolioGridSection />
      <FrameworkSection />
    </>
  );
}