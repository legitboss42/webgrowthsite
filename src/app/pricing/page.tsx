import PricingHero from "@/components/pricing/PricingHero";
import TiersSection from "@/components/pricing/TiersSection";
import ValueComparison from "@/components/pricing/ValueComparison";
import PricingFaqSection from "@/components/pricing/PricingFaqSection";
import { pricingFaqs } from "@/lib/pricing-faqs";
import StructuredData from "@/components/StructuredData";
import SectionReveals from "@/components/home/SectionReveals";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
} from "@/lib/seo";

const PAGE_PATH = "/pricing/";

const pageDescription =
  "Clear starting tiers for business websites alongside scoped AI setup, readiness audits, and monthly care plans. Transparent pricing without hidden lock-in; you own your code, domain, and AI accounts.";

export const metadata = buildPageMetadata({
  title: "Transparent Website and Business AI Pricing | Web Growth",
  description: pageDescription,
  path: PAGE_PATH,
  keywords: [
    "business website and ai automation pricing",
    "website redesign packages",
    "small business ai setup cost",
    "monthly website maintenance retainer",
    "transparent web design pricing",
  ],
});

const schemas = [
  buildFaqSchema(pricingFaqs, PAGE_PATH),
  buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Pricing", path: PAGE_PATH },
  ]),
].filter((schema): schema is NonNullable<typeof schema> => schema !== null);

export default function Page() {
  return (
    <>
      <StructuredData data={schemas} />
      <SectionReveals />
      <PricingHero />
      <TiersSection />
      <ValueComparison />
      <PricingFaqSection />
    </>
  );
}