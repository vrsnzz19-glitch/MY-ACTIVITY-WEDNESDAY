export interface Project {
  slug: string;
  name: string;
  description: string;
}

export const projects: Project[] = [
  {
    slug: "tonevault-rig-presets",
    name: "ToneVault Rig Presets",
    description:
      "A preset and signal-chain organizer for guitar effect pedals with clean database structure and quick rig lookups.",
  },
  {
    slug: "mdc-announcement-hub",
    name: "MDC Announcement Hub",
    description:
      "A campus announcement feed built to share timely school notices, schedules, and updates in one place.",
  },
  {
    slug: "tubigon-tech-toolkit",
    name: "Tubigon Tech Toolkit",
    description:
      "A collection of practical utility functions and local helper tools built for everyday development tasks.",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
