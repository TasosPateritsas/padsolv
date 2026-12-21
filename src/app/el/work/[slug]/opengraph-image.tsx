import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";
import { ogContentType, ogSize, projectOgImage } from "@/lib/ogCard";
import { projectCardAlt } from "@/lib/seo";

export const size = ogSize;
export const contentType = ogContentType;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

// One image per project, with alt text naming the project and what was built.
export async function generateImageMetadata({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return [];
  return [{ id: "card", alt: projectCardAlt(project, "el"), size: ogSize, contentType: ogContentType }];
}

export default async function Image({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return projectOgImage(project, "el");
}
