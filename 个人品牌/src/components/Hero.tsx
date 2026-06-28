import { profile, type ActionVariant } from "@/data/profile";

const actionStyles: Record<ActionVariant, string> = {
  primary: "border-sky-300 bg-sky-500 text-white shadow-[0_18px_42px_rgba(14,165,233,0.28)] hover:-translate-y-0.5 hover:bg-sky-600",
  secondary: "border-white/80 bg-white/70 text-slate-800 shadow-sm hover:-translate-y-0.5 hover:border-sky-200 hover:bg-white",
  ghost: "border-transparent bg-transparent text-slate-600 hover:bg-white/60 hover:text-sky-700"
};

export function Hero() {
  return (
    <section id={profile.hero.id} className="relative isolate overflow-hidden px-4 pb-20 pt-28 sm:px-6 lg:px-8 lg:pb-28 lg:pt-32">
      <div className="absolute inset-0 -z-20 bg-ai-grid opacity-55 [mask-image:linear-gradient(to_bottom,black,transparent_86%)]" />
      <div className="absolute -left-28 top-20 -z-10 h-80 w-80 rounded-full bg-sky-300/30 blur-3xl" />
      <div className="absolute right-[-8rem] top-10 -z-10 h-[28rem] w-[28rem] rounded-full bg-violet-300/30 blur-3xl" />
      <div className="absolute bottom-12 left-1/2 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-200/40 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
        <div>
          <p className="inline-flex rounded-full border border-sky-200/80 bg-white/60 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-sky-700 shadow-sm backdrop-blur-xl">
            {profile.hero.eyebrow}
          </p>
          <h1 className="mt-6 max-w-4xl text-balance text-5xl font-semibold leading-tight text-slate-950 sm:text-6xl lg:text-7xl">
            {profile.person.name}
          </h1>
          <p className="mt-5 max-w-3xl text-xl leading-8 text-slate-800 sm:text-2xl">
            {profile.person.position}
          </p>
          <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">{profile.person.intro}</p>

          <div className="mt-7 flex flex-wrap gap-2">
            {profile.hero.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/75 bg-white/60 px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-sky-200 hover:text-sky-700"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            {profile.hero.actions.map((action) => (
              <a
                key={action.label}
                href={action.href}
                download={action.download}
                className={`rounded-2xl border px-5 py-3 text-sm font-semibold transition duration-300 ${actionStyles[action.variant]}`}
              >
                {action.label}
              </a>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="glass-card relative overflow-hidden rounded-[2rem] p-4 sm:p-5">
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(14,165,233,0.18),transparent_40%,rgba(168,85,247,0.14))]" />
            <div className="relative overflow-hidden rounded-[1.5rem] border border-white/80 bg-white/50">
              <img src={profile.person.avatar.src} alt={profile.person.avatar.alt} className="h-auto w-full object-contain" />
            </div>
            <div className="relative mt-4 grid gap-3 sm:grid-cols-3">
              {profile.hero.metrics.map((item) => (
                <div key={item.label} className="rounded-2xl border border-white/70 bg-white/60 p-4 shadow-sm backdrop-blur-xl">
                  <p className="text-2xl font-semibold text-slate-950">{item.value}</p>
                  <p className="mt-1 text-sm text-slate-500">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {profile.hero.dataLabels.map((item) => (
              <div key={item.label} className="rounded-2xl border border-sky-100/90 bg-white/50 p-4 shadow-sm backdrop-blur-xl">
                <p className="text-xs text-slate-500">{item.label}</p>
                <p className="mt-1 text-sm font-semibold text-sky-700">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
