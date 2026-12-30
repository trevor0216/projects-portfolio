import { HomeStage } from "@/components/HomeStage";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <h1 data-page-heading tabIndex={-1} className="sr-only">
        Jan Tai&apos;s projects
      </h1>
      <HomeStage />
      <noscript>
        <ul className="p-6">
          {projects.map((p) => (
            <li key={p.slug}>
              <a href={`/projects/${p.slug}`}>{p.title}</a>
            </li>
          ))}
        </ul>
      </noscript>
    </main>
  );
}
