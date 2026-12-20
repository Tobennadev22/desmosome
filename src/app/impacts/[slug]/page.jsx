import { notFound } from "next/navigation";
import ProjectDetail from "@/components/detail/ProjectDetail";
import { impactProjectDetails } from "@/data/impactProjectDetails";

// Unknown slugs return the 404 page.
export const dynamicParams = false;

const findProject = (slug) => impactProjectDetails.find((item) => item.slug === slug);

export function generateStaticParams() {
  return impactProjectDetails.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: findProject(slug)?.title };
}

export default async function ImpactProjectPage({ params }) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) notFound();

  return <ProjectDetail project={project} />;
}
