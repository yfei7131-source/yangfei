import { profile } from "@/data/profile";

export function Experience() {
  const experience = profile.sections.experience;

  return (
    <section id={experience.id} className="relative px-4 py-20 sm:px-6 lg:px-8">
      <div className="absolute inset-y-0 left-0 -z-10 w-1/2 bg-[radial-gradient(circle_at_0%_40%,rgba(125,211,252,0.18),transparent_58%)]" />
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="section-eyebrow">{experience.eyebrow}</p>
          <h2 className="mt-4 text-3xl font-semibold text-slate-950 sm:text-5xl">{experience.title}</h2>
          <p className="mt-5 text-base leading-8 text-slate-600">{experience.description}</p>
        </div>

        <div className="mt-12 space-y-6 border-l border-sky-200/80 pl-5 md:pl-8">
          {experience.items.map((item) => (
            <article key={`${item.company}-${item.period}`} className="glass-card relative rounded-[1.6rem] p-6 transition duration-300 hover:-translate-y-1 hover:border-sky-200">
              <span className="absolute -left-[29px] top-7 h-3 w-3 rounded-full border border-white bg-sky-400 shadow-[0_0_22px_rgba(56,189,248,0.65)] md:-left-[41px]" />
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <p className="text-sm font-semibold text-sky-700">{item.period}</p>
                  <h3 className="mt-2 text-2xl font-semibold text-slate-950">{item.company}</h3>
                  <p className="mt-2 text-slate-600">{item.role}</p>
                </div>
                <p className="w-fit rounded-full border border-white/80 bg-white/60 px-4 py-2 text-sm text-slate-600 shadow-sm backdrop-blur">
                  {item.location}
                </p>
              </div>

              <p className="mt-5 text-base leading-8 text-slate-600">{item.summary}</p>

              <div className="mt-6 grid gap-6 lg:grid-cols-2">
                <div>
                  <p className="text-sm font-semibold text-slate-950">{experience.labels.responsibilities}</p>
                  <ul className="mt-3 space-y-3 text-sm leading-6 text-slate-600">
                    {item.responsibilities.map((text) => (
                      <li key={text} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                        <span>{text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-950">{experience.labels.achievements}</p>
                  <ul className="mt-3 space-y-3 text-sm leading-6 text-slate-600">
                    {item.achievements.map((text) => (
                      <li key={text} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                        <span>{text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {item.keywords.map((keyword) => (
                  <span key={keyword} className="rounded-full border border-sky-100 bg-sky-50/70 px-3 py-1.5 text-xs font-medium text-sky-700">
                    {keyword}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
