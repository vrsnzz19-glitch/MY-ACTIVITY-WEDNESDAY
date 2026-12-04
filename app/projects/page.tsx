import Link from "next/link";
import { projects } from "@/lib/projects";

export default function ProjectsPage() {
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold">Projects</h2>
      <p>Select a project below to view its details:</p>

      <ul className="list-disc pl-5 space-y-2">
        {projects.map((project) => (
          <li key={project.slug}>
            <Link href={`/projects/${project.slug}`} className="underline">
              {project.name}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}