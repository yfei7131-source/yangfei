import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-white/70 bg-white/40 px-4 py-8 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
        <p>{profile.footer.text}</p>
        <div className="flex flex-wrap gap-3">
          {profile.site.nav.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-sky-700">
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
