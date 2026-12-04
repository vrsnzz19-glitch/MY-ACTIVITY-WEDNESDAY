import type { ReactNode } from "react";

export default function ProjectsLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <div className="mx-auto max-w-3xl px-8 py-6">
      <h1 className="mb-6 text-sm font-semibold uppercase tracking-wide text-slate-500">
        My Projects
      </h1>
      {children}
    </div>
  );
}
