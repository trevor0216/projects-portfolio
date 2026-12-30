// Every project on the site. The home page makes one cloud per entry, in order.
// To add one with Claude Code, type /add-project.

export const MAX_PROJECTS = 6;

export type Project = {
  /** Page address: /projects/<slug>. Lowercase words joined by hyphens. */
  slug: string;
  /** Written inside the cloud. Keep it to about 24 characters. */
  title: string;
  /** One line inside the cloud, under the title. Keep it to about 60 characters. */
  subtitle: string;
  description: string;
  /** Where "Visit project" goes. Leave "" to hide the button. */
  url: string;
  /** A file in public/, such as "/projects/my-project.png". "" shows a doodle. */
  image: string;
  /** Set to true to show an "in progress" label on the project page. */
  inProgress?: boolean;
};

export const projects: Project[] = [
  {
    slug: "automated-job-search",
    title: "Automated Job Search",
    subtitle: "Using Clay, Apollo and Instantly to find roles and send outreach",
    description:
      "Job searching by hand is slow and repetitive. Jan is building a workflow with Clay, Apollo and Instantly that finds roles and sends the outreach automatically.",
    url: "",
    image: "",
    inProgress: true,
  },
  {
    slug: "project-two",
    title: "Project Two",
    subtitle: "An example. Say what it does and which tools it uses",
    description:
      "This is a second example project. Swap in two or three sentences about the problem, what Jan built, and what changed because of it.",
    url: "https://example.com",
    image: "",
  },
];

if (projects.length > MAX_PROJECTS) {
  throw new Error(
    `src/data/projects.ts has ${projects.length} projects, but the home page fits ${MAX_PROJECTS}. Remove some.`,
  );
}
if (new Set(projects.map((p) => p.slug)).size !== projects.length) {
  throw new Error("Two projects in src/data/projects.ts share the same slug.");
}
