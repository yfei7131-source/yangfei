import { profile } from "@/data/profile";

export function Resume() {
  const resume = profile.sections.resume;

  return (
    <section id={resume.id} className="relative px-4 py-20 sm:px-6 lg:px-8">
      <div className="absolute inset-x-0 top-10 -z-10 h-80 bg-[radial-gradient(circle_at_50%_0%,rgba(196,181,253,0.22),transparent_62%)]" />
      <div className="mx-auto max-w-6xl">
        <div className="glass-card rounded-[2rem] p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="section-eyebrow">{resume.eyebrow}</p>
              <h2 className="mt-4 text-3xl font-semibold text-slate-950 sm:text-5xl">{resume.title}</h2>
              <p className="mt-5 text-base leading-8 text-slate-600">{resume.summary}</p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={resume.download.href}
                download
                className="rounded-2xl border border-sky-300 bg-sky-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_18px_42px_rgba(14,165,233,0.26)] transition hover:-translate-y-0.5 hover:bg-sky-600"
              >
                {resume.download.label}
              </a>
              <a
                href={resume.download.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl border border-white/80 bg-white/70 px-5 py-3 text-sm font-semibold text-slate-800 shadow-sm backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-sky-200 hover:bg-white"
              >
                {resume.openPdf.label}
              </a>
            </div>
          </div>

          <div className="mt-10 space-y-8">
            {resume.pages.map((page, index) => (
              <div key={page} className="overflow-hidden rounded-[1.4rem] border border-slate-200/80 bg-white shadow-[0_26px_72px_rgba(15,23,42,0.12)]">
                <img src={page} alt={`简历第 ${index + 1} 页`} className="h-auto w-full" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
