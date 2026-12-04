import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold">Project not found</h2>
      <p>We couldn&apos;t find that project in the projects list.</p>
      <Link href="/" className="inline-block underline">
        Go back home
      </Link>
    </section>
  );
}
