import { notFound } from "next/navigation";
import { publishedProjects } from "@/lib/content";

// Project detail route. Draft/approval-pending projects are not public,
// so every slug currently 404s until a project is approved + published
// (then it is added to publishedProjects / Supabase with approved=true).
export default async function ProjectDetail({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { slug } = await params;
  const project = (publishedProjects as readonly { slug: string }[]).find((p) => p.slug === slug);
  if (!project) notFound();
  return null;
}
