import { profile } from "@/data/profile";

export function Skills() {
  const skills = profile.sections.skills;

  return (
    <section id={skills.id} className="relative px-4 py-20 sm:px-6 lg:px-8">
      <div className="absolute inset-x-0 top-24 -z-10 h-80 bg-[radial-gradient(circle_at_70%_20%,rgba(196,181,253,0.24),transparent_62%)]" />
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="section-eyebrow">{skills.eyebrow}</p>
          <h2 className="mt-4 text-3xl font-semibold text-slate-950 sm:text-5xl">{skills.title}</h2>
          <p className="mt-5 text-base leading-8 text-slate-600">{skills.description}</p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skills.groups.map((group) => (
            <article
              key={group.title}
              className="glass-card group rounded-[1.6rem] p-6 transition duration-300 hover:-translate-y-1 hover:border-sky-200 hover:shadow-[0_28px_86px_rgba(14,165,233,0.16)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold text-slate-950">{group.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-500">{group.description}</p>
                </div>
                <span className="h-3 w-3 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.55)]" />
              </div>

              <div className="mt-6 space-y-4">
                {group.items.map((item) => (
                  <div key={item.name}>
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <span className="text-slate-700">{item.name}</span>
                      <span className="font-semibold text-sky-700">{item.level}%</span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200/70">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-sky-500 via-cyan-400 to-violet-400 transition-all duration-500 group-hover:brightness-110"
                        style={{ width: `${item.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
