import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/lib/projects";
import FavoriteButton from "./favorite-button";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // Demo delay so loading.tsx can be seen
  await new Promise<void>((resolve) => setTimeout(resolve, 2000));

  if (slug === "broken") {
    throw new Error("This project page is intentionally broken.");
  }

  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="space-y-4">
      <h2 className="text-2xl font-semibold">{project.name}</h2>
      <p>{project.description}</p>
      <FavoriteButton />
      <Link href="/projects" className="inline-block underline">
        Back to projects
      </Link>
    </article>
  );
}
