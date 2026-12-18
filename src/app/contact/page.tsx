import ContactHero from "@/components/contact/ContactHero";
import RemoteSection from "@/components/contact/RemoteSection";
import PostContactSection from "@/components/contact/PostContactSection";
import StructuredData from "@/components/StructuredData";
import SectionReveals from "@/components/home/SectionReveals";
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  buildProfessionalServiceSchema,
} from "@/lib/seo";

const PAGE_PATH = "/contact/";

const pageDescription =
  "Request a practical website and AI readiness review from Web Growth. Pick your focus and biggest bottleneck to get a tailored starting recommendation, or launch a pre-filled WhatsApp message directly.";

export const metadata = buildPageMetadata({
  title: "Contact Web Growth | Website and AI Readiness Review",
  description: pageDescription,
  path: PAGE_PATH,
  keywords: [
    "website and AI readiness review",
    "contact web growth",
    "website review lagos",
    "ai automation consultation",
    "website redesign quote",
  ],
});

/* Breadcrumb plus the legacy ProfessionalService WebPage schema carried over
   from the previous contact page so existing schema coverage does not drop. */
const schemas = [
  buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Contact", path: PAGE_PATH },
  ]),
  buildProfessionalServiceSchema(PAGE_PATH, pageDescription),
].filter((schema): schema is NonNullable<typeof schema> => schema !== null);

export default function ContactPage() {
  return (
    <>
      <StructuredData data={schemas} />
      <SectionReveals />
      <ContactHero />
      <RemoteSection />
      <PostContactSection />
    </>
  );
}