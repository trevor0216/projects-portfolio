// All site copy lives here. Replace every [bracketed] placeholder before
// sending the site to recruiters.

export type Project = {
  title: string;
  summary: string;
  tech: string[];
  liveUrl?: string;
  codeUrl?: string;
};

export const site = {
  name: "[Your Name]",
  intro: "[One or two sentences: what you do and what role you want.]",
  // Add { label, href } entries for email, GitHub, LinkedIn and resume.
  links: [] as { label: string; href: string }[],
};

export const projects: Project[] = [
  {
    title: "[Project name]",
    summary: "[What it does, what you built, and the result.]",
    tech: ["[Tool]", "[Tool]"],
  },
];
