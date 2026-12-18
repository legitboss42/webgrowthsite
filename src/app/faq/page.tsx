import FaqAccordionSection from "@/components/faq/FaqAccordionSection";
import FaqHero from "@/components/faq/FaqHero";
import FaqRouterSection from "@/components/faq/FaqRouterSection";
import { FaqStudioProvider } from "@/components/faq/FaqStudioProvider";
import StructuredData from "@/components/StructuredData";
import SectionReveals from "@/components/home/SectionReveals";
import { faqItems } from "@/lib/faq-data";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
} from "@/lib/seo";

const PAGE_PATH = "/faq/";

/* Title, description, and keywords are verbatim from the approved
   comp's seoMetaMap.faq entry. */
export const metadata = buildPageMetadata({
  title:
    "Website Design, SEO & AI Setup FAQ | Timelines, Pricing & Ownership | Web Growth",
  description:
    "Clear answers on Web Growth website timelines (2 to 8 weeks), AI setup API billing, 100% client ownership, revisions, and what happens after you enquire.",
  path: PAGE_PATH,
  keywords: [
    "website design and AI setup FAQ",
    "how long does a business website take",
    "who owns my AI automation workflows",
    "small business AI API costs",
  ],
});

/* FAQPage plus BreadcrumbList, the two schemas the comp declares. Every
   question and answer is emitted from the same server-side data module
   the accordion island renders, so the schema can never drift from the
   visible copy. */
const schemas = [
  buildFaqSchema(
    faqItems.map((item) => ({ question: item.question, answer: item.answer })),
    PAGE_PATH
  ),
  buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "FAQ", path: PAGE_PATH },
  ]),
].filter((schema): schema is NonNullable<typeof schema> => schema !== null);

export default function FaqPage() {
  return (
    <>
      <StructuredData data={schemas} />
      <SectionReveals />
      <FaqStudioProvider>
        <FaqHero />
        <FaqAccordionSection />
        <FaqRouterSection />
      </FaqStudioProvider>
    </>
  );
}