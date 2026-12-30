import { projects, site } from "@/data/site";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-20">
      <header>
        <h1 className="text-4xl font-semibold tracking-tight">{site.name}</h1>
        <p className="mt-4 text-lg leading-8">{site.intro}</p>
        {site.links.length > 0 && (
          <nav aria-label="Contact" className="mt-4 flex flex-wrap gap-4">
            {site.links.map((link) => (
              <a key={link.href} href={link.href} className="underline">
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <section aria-labelledby="projects" className="mt-16">
        <h2 id="projects" className="text-2xl font-semibold">
          Projects
        </h2>
        <ul className="mt-6 space-y-10">
          {projects.map((project) => (
            <li key={project.title}>
              <h3 className="text-xl font-medium">{project.title}</h3>
              <p className="mt-2 leading-7">{project.summary}</p>
              <p className="mt-2 text-sm opacity-70">
                {project.tech.join(", ")}
              </p>
              <div className="mt-2 flex gap-4">
                {project.liveUrl && (
                  <a href={project.liveUrl} className="underline">
                    View {project.title}
                  </a>
                )}
                {project.codeUrl && (
                  <a href={project.codeUrl} className="underline">
                    Code for {project.title}
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
