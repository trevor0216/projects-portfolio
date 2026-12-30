import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BackHome } from "@/components/BackHome";
import { puffRing } from "@/components/cloudShape";
import { Rough } from "@/components/Rough";
import { projects } from "@/data/projects";

type Props = PageProps<"/projects/[slug]">;

// Wait for the whole page instead of showing a loading state: the swirl covers
// the screen until it's ready.
export const instant = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function findProject(params: Props["params"]) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await findProject(params);
  return { title: `${project.title} | Jan Tai`, description: project.subtitle };
}

function PlaceholderDoodle() {
  return (
    <svg viewBox="0 0 800 450" className="block w-full overflow-visible" role="img" aria-label="Placeholder for a project image">
      <Rough seed={201} d="M8 10 L792 6 L794 442 L6 445Z" fill="#fffdf8" roughness={2} />
      <Rough seed={202} d="M8 330 C150 300 250 250 380 290 C520 335 640 270 792 300" />
      <Rough seed={203} d={puffRing(610, 110, 68, 34, 9)} fill="#80512f" />
      <Rough seed={204} d={puffRing(200, 130, 46, 24, 8)} fill="#8a5a37" />
    </svg>
  );
}

export default async function ProjectPage({ params }: Props) {
  const project = await findProject(params);

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 pb-20 pt-8 sm:pt-12">
      <BackHome />

      <h1
        data-page-heading
        tabIndex={-1}
        className="mt-10 text-balance font-hand text-5xl leading-none sm:text-7xl"
      >
        {project.title}
      </h1>
      <p className="mt-4 max-w-[40ch] text-balance font-hand text-2xl leading-tight">
        {project.subtitle}
      </p>
      {project.inProgress && (
        <p className="relative mt-5 inline-block -rotate-2 px-4 py-2 font-hand text-xl leading-none">
          <svg
            viewBox="0 0 120 36"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <Rough seed={231} d="M4 5 L117 3 L115 33 L3 34Z" strokeWidth={2.5} />
          </svg>
          in progress
        </p>
      )}
      <p className="mt-6 max-w-[60ch] whitespace-pre-line text-lg leading-relaxed">
        {project.description}
      </p>

      {project.url && (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="relative mt-8 inline-block px-8 py-4 font-hand text-2xl leading-none text-[#fffaf0] transition-transform duration-200 hover:-rotate-2 hover:scale-105"
        >
          <svg
            viewBox="0 0 220 60"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <Rough seed={221} d="M12 6 C70 2 150 3 208 6 C218 20 218 42 208 54 C150 58 70 58 12 55 C2 42 2 18 12 6Z" fill="#80512f" strokeWidth={3} />
          </svg>
          <span className="relative">
            Visit project<span className="sr-only"> (opens in a new tab)</span>
          </span>
        </a>
      )}

      <div className="mt-12">
        {project.image ? (
          <Image
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            width={1600}
            height={900}
            sizes="(min-width: 768px) 720px, 100vw"
            className="h-auto w-full border-[3px] border-ink"
            priority
          />
        ) : (
          <PlaceholderDoodle />
        )}
      </div>
    </main>
  );
}
