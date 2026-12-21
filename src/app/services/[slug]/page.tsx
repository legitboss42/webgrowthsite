import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetailPage from "@/components/service-detail/ServiceDetailPage";
import ServiceDetailTemplateClient from "@/components/ServiceDetailTemplateClient";
import { ALL_SERVICE_PAGES, buildServiceMetadata } from "@/lib/newServiceConfigs";
import {
  getServiceDetail,
  serviceRouteKeys,
  type ServiceDetailKey,
} from "@/lib/service-detail-data";
import { buildPageMetadata } from "@/lib/seo";

/* The approved dynamic service template route (mockup 09). The four
   designed slugs render the SSR ServiceDetailPage; the remaining
   slugs keep their legacy server-rendered client template so nothing
   regresses while the redesign rolls forward. All headings, FAQs,
   internal links, and JSON-LD are emitted on the server. */

export function generateStaticParams() {
  return Object.keys(serviceRouteKeys).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const detail = getServiceDetail(slug);

  if (detail) {
    return buildPageMetadata({
      title: detail.seoTitle,
      description: detail.seoDesc,
      path: detail.slug,
      keywords: detail.seoKw.split(", "),
    });
  }

  const legacy = ALL_SERVICE_PAGES[slug];
  if (legacy) {
    return buildServiceMetadata(
      legacy,
      `https://webgrowth.info/services/${slug}`
    );
  }

  return {};
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const detail = getServiceDetail(slug);

  if (detail) {
    return <ServiceDetailPage detail={detail} />;
  }

  const legacy = ALL_SERVICE_PAGES[slug];
  if (legacy) {
    return <ServiceDetailTemplateClient service={legacy} />;
  }

  notFound();
}

/* Type-level guard: every designed key resolves to a real route. */
export type _DesignedSlugs = ServiceDetailKey;