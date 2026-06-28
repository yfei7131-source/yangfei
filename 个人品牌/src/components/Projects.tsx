import { profile } from "@/data/profile";

export function Projects() {
  const projects = profile.sections.projects;

  return (
    <section id={projects.id} className="relative px-4 py-20 sm:px-6 lg:px-8">
      <div className="absolute inset-x-0 top-20 -z-10 h-96 bg-[radial-gradient(circle_at_50%_0%,rgba(56,189,248,0.18),transparent_62%)]" />
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="section-eyebrow">{projects.eyebrow}</p>
            <h2 className="mt-4 text-3xl font-semibold text-slate-950 sm:text-5xl">{projects.title}</h2>
            <p className="mt-5 text-base leading-8 text-slate-600">{projects.description}</p>
          </div>
          <div className="glass-soft grid grid-cols-3 gap-2 rounded-full p-2">
            {projects.items.map((project, index) => (
              <a
                key={project.name}
                href={`#project-${index + 1}`}
                className="grid h-10 w-10 place-items-center rounded-full text-sm font-semibold text-slate-500 transition hover:bg-white/70 hover:text-sky-700"
              >
                {String(index + 1).padStart(2, "0")}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 space-y-8">
          {projects.items.map((project, index) => {
            const hasImage = Boolean(project.image);

            return (
              <article
                id={`project-${index + 1}`}
                key={project.name}
                className="glass-card group overflow-hidden rounded-[2rem] transition duration-300 hover:-translate-y-1 hover:border-sky-200 hover:shadow-[0_30px_92px_rgba(14,165,233,0.16)]"
              >
                <div className={`grid ${hasImage ? "lg:grid-cols-[0.94fr_1.06fr]" : ""}`}>
                  {project.image ? (
                    <div className="relative flex min-h-72 items-center justify-center overflow-hidden border-b border-white/70 bg-gradient-to-br from-sky-50/70 via-white/50 to-violet-50/70 p-4 sm:p-6 lg:border-b-0 lg:border-r">
                      <div className="absolute inset-0 bg-ai-grid opacity-35" />
                      <img
                        src={project.image}
                        alt={project.imageAlt ?? project.name}
                        className="relative z-10 h-auto max-h-[430px] w-full rounded-2xl border border-white/80 bg-white/70 object-contain p-2 shadow-[0_22px_64px_rgba(15,23,42,0.12)]"
                      />
                      <div className="absolute left-5 top-5 z-20 rounded-full border border-white/80 bg-white/70 px-4 py-2 text-sm font-semibold text-sky-700 shadow-sm backdrop-blur-xl">
                        {String(index + 1).padStart(2, "0")}
                      </div>
                    </div>
                  ) : null}

                  <div className="relative p-6 sm:p-8">
                    {!hasImage ? (
                      <div className="mb-6 flex items-center gap-4">
                        <span className="rounded-full border border-sky-100 bg-sky-50/80 px-4 py-2 text-sm font-semibold text-sky-700">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="h-px flex-1 bg-gradient-to-r from-sky-200 to-transparent" />
                      </div>
                    ) : null}

                    <div className="flex flex-wrap gap-2">
                      <span className="rounded-full border border-sky-100 bg-sky-50/80 px-3 py-1.5 text-xs font-semibold text-sky-700">
                        {project.period}
                      </span>
                      <span className="rounded-full border border-violet-100 bg-violet-50/80 px-3 py-1.5 text-xs font-semibold text-violet-700">
                        {project.role}
                      </span>
                    </div>

                    <h3 className="mt-5 text-2xl font-semibold leading-tight text-slate-950 sm:text-3xl">{project.name}</h3>
                    <p className="mt-4 text-base leading-8 text-slate-600">{project.summary}</p>

                    <div className="mt-7 grid gap-6 xl:grid-cols-2">
                      <div>
                        <p className="text-sm font-semibold text-sky-700">{projects.labels.content}</p>
                        <ul className="mt-3 space-y-3 text-sm leading-6 text-slate-600">
                          {project.content.map((item) => (
                            <li key={item} className="flex gap-3">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-emerald-700">{projects.labels.results}</p>
                        <ul className="mt-3 space-y-3 text-sm leading-6 text-slate-600">
                          {project.results.map((item) => (
                            <li key={item} className="flex gap-3">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-7 flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span key={tech} className="rounded-full border border-white/80 bg-white/60 px-3 py-1.5 text-xs font-medium text-slate-600 shadow-sm backdrop-blur">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
