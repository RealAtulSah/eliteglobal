import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePageTemplate } from "@/components/layout/ServicePageTemplate";
import { servicesData } from "@/data/services";
import {
  getServiceCategoryBySlug,
  servicesCatalog,
} from "@/data/servicesCatalog";

const EXISTING_STATIC_SLUGS = new Set([
  "hardware-support",
  "software-support",
  "network-management",
  "cloud-services",
  "cybersecurity",
  "managed-it-services",
  "remote-support",
  "on-site-support",
  "web-design-and-development",
]);

export function generateStaticParams() {
  return servicesCatalog
    .filter((category) => !EXISTING_STATIC_SLUGS.has(category.slug))
    .map((category) => ({
      slug: category.slug,
    }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getServiceCategoryBySlug(slug);
  const service = servicesData[slug];

  if (!category && !service) {
    return {
      title: "Service Not Found | Elite Global Technology",
    };
  }

  const title = category
    ? `${category.title} | Elite Global Technology`
    : `${slug} | Elite Global Technology`;
  const description = category?.summary || service?.heroDescription || "";

  return {
    title,
    description,
    alternates: {
      canonical: `/services/${slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://eliteglobal-flax.vercel.app/services/${slug}`,
      siteName: "Elite Global Technology",
      type: "website",
    },
  };
}

export default async function DynamicServiceCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = servicesData[slug];

  if (!data) {
    notFound();
  }

  return <ServicePageTemplate data={data} />;
}
