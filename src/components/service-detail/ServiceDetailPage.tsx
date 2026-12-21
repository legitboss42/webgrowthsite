import Link from "next/link";
import { buildWhatsAppUrl } from "@/lib/site";
import { buildBreadcrumbSchema, buildFaqSchema, buildProfessionalServiceSchema, buildServiceSchema } from "@/lib/seo";
import type { ServiceDetail } from "@/lib/service-detail-data";
import IslandTilt from "@/components/home/IslandTilt";
import SectionReveals from "@/components/home/SectionReveals";
import StructuredData from "@/components/StructuredData";
import ServiceDetailHero from "@/components/service-detail/ServiceDetailHero";
import ServiceEcosystem from "@/components/service-detail/ServiceEcosystem";
import ServiceDeliverables from "@/components/service-detail/ServiceDeliverables";
import ServiceFaqList from "@/components/service-detail/ServiceFaqList";
import ServiceQualification from "@/components/service-detail/ServiceQualification";
import ServiceSwitcherBar from "@/components/service-detail/ServiceSwitcherBar";

/* The approved service detail template (mockup 09) rendered as one SSR
   component shared by all four designed service routes. Sections 09.1
   to 09.5 plus the route switcher, all copy verbatim from the comp's
   serviceData block. Structured data lives here rather than in the page
   file so the template owns its own JSON-LD: ProfessionalService WebPage,
   BreadcrumbList, and the service specific FAQPage the comp declares.
   Motion is limited to the CSS beam pulse, the shared scroll reveal
   island, and the deliverable card tilt; all three honor reduced motion. */

export default function ServiceDetailPage({
  detail,
}: {
  detail: ServiceDetail;
}) {
  const schemas = [
    buildProfessionalServiceSchema(detail.slug, detail.seoDesc),
    buildServiceSchema({
      path: detail.slug,
      name: detail.breadcrumb,
      description: detail.seoDesc,
      serviceType: detail.serviceType,
    }),
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services/" },
      { name: detail.breadcrumb, path: detail.slug },
    ]),
    buildFaqSchema(detail.faqs, detail.slug),
  ].filter((schema): schema is NonNullable<typeof schema> => schema !== null);

  return (
    <>
      <StructuredData data={schemas} />
      <SectionReveals />
      <IslandTilt />

      <ServiceSwitcherBar activeKey={detail.key} />
      <ServiceDetailHero detail={detail} />
      <ServiceQualification detail={detail} />
      <ServiceDeliverables detail={detail} />
      <ServiceEcosystem detail={detail} />

      {/* 09.5 service FAQ + bottom conversion CTA */}
      <section className="wg-reveal py-14 lg:py-24">
        <div className="mx-auto max-w-4xl space-y-12 px-4 sm:px-6 lg:px-8">
          <div>
            {/* Craft floor: no kicker above a heading; the H2 carries the section. */}
            <h2 className="font-display text-3xl font-bold text-[#F4F6F9]">
              Common Questions About This Service
            </h2>
            <div className="mt-6">
              <ServiceFaqList faqs={detail.faqs} />
            </div>
          </div>

          {/* Bottom review CTA */}
          <div className="studio-glass border-beam rounded-3xl p-7 text-center sm:p-10">
            <h2 className="font-display text-2xl font-bold text-[#F4F6F9] sm:text-3xl">
              {detail.bottomTitle}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-[#A9B4C6] sm:text-base">
              Tell Web Growth what is currently slowing your site or business
              down. We reply with written observations and a clear fixed scope
              before any work begins.
            </p>
            <div className="mt-4 flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
              <Link
                href="/contact/"
                className="btn-gold w-full rounded-xl px-6 py-3.5 text-sm font-semibold sm:w-auto"
              >
                Start Your Website Review -&gt;
              </Link>
              <a
                href={buildWhatsAppUrl(
                  "Hello Web Growth, I would like to discuss a service scope."
                )}
                target="_blank"
                rel="noopener"
                className="btn-glass w-full rounded-xl px-6 py-3.5 text-sm font-semibold sm:w-auto"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}