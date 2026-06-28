import { profile } from "@/data/profile";

export function About() {
  const about = profile.sections.about;

  return (
    <section id={about.id} className="relative px-4 py-20 sm:px-6 lg:px-8">
      <div className="absolute inset-x-0 top-8 -z-10 h-64 bg-[radial-gradient(circle_at_18%_20%,rgba(56,189,248,0.16),transparent_58%)]" />
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr]">
          <div>
            <p className="section-eyebrow">{about.eyebrow}</p>
            <h2 className="mt-4 max-w-3xl text-balance text-3xl font-semibold leading-tight text-slate-950 sm:text-5xl">
              {about.title}
            </h2>
          </div>

          <div className="glass-soft rounded-[1.75rem] p-6 text-base leading-8 text-slate-600 sm:p-8">
            <div className="space-y-5">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {about.highlights.map((item) => (
            <div key={item.label} className="glass-card rounded-[1.5rem] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_80px_rgba(14,165,233,0.16)]">
              <p className="text-sm text-slate-500">{item.label}</p>
              <p className="mt-2 text-xl font-semibold text-slate-950">{item.value}</p>
            </div>
          ))}
        </div>

        <div className="glass-soft mt-5 rounded-[1.5rem] p-6">
          <p className="text-sm font-semibold text-sky-700">{about.focusTitle}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {about.focus.map((item) => (
              <span key={item} className="rounded-full border border-white/70 bg-white/60 px-3 py-2 text-sm text-slate-600 shadow-sm backdrop-blur">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
