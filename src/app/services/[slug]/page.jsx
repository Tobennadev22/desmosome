import { notFound } from "next/navigation";
import ServiceDetail from "@/components/detail/ServiceDetail";
import { serviceDetails } from "@/data/serviceDetails";

// Unknown slugs return the 404 page.
export const dynamicParams = false;

const findService = (slug) => serviceDetails.find((item) => item.slug === slug);

export function generateStaticParams() {
  return serviceDetails.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: findService(slug)?.title };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) notFound();

  return <ServiceDetail service={service} />;
}
