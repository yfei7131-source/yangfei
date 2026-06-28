import { profile } from "@/data/profile";

export function Contact() {
  const contact = profile.sections.contact;

  return (
    <section id={contact.id} className="relative px-4 py-20 sm:px-6 lg:px-8">
      <div className="absolute inset-x-0 bottom-0 -z-10 h-72 bg-[radial-gradient(circle_at_70%_40%,rgba(56,189,248,0.16),transparent_62%)]" />
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <div>
            <p className="section-eyebrow">{contact.eyebrow}</p>
            <h2 className="mt-4 text-3xl font-semibold text-slate-950 sm:text-5xl">{contact.title}</h2>
            <p className="mt-5 text-base leading-8 text-slate-600">{contact.description}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {contact.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="glass-card group rounded-[1.5rem] p-5 transition duration-300 hover:-translate-y-1 hover:border-sky-200 hover:shadow-[0_28px_80px_rgba(14,165,233,0.15)]"
              >
                <p className="text-sm text-slate-500">{link.label}</p>
                <p className="mt-2 break-words text-lg font-semibold text-slate-950 transition group-hover:text-sky-700">{link.value}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
