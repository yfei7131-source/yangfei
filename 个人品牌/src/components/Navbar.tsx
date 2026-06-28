import { profile } from "@/data/profile";

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/50 bg-white/60 backdrop-blur-2xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href={`#${profile.hero.id}`} className="group flex min-w-0 items-center gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-sky-200 bg-white/80 text-sm font-semibold text-sky-600 shadow-sm transition group-hover:border-violet-200 group-hover:text-violet-600">
            {profile.person.name.slice(0, 1)}
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold text-slate-950">{profile.person.name}</span>
            <span className="block truncate text-xs text-slate-500">{profile.person.location}</span>
          </span>
        </a>

        <div className="flex min-w-0 flex-1 justify-end">
          <div className="scrollbar-none flex max-w-full gap-1 overflow-x-auto rounded-full border border-white/70 bg-white/60 p-1 shadow-sm backdrop-blur-xl">
            {profile.site.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-sky-100/80 hover:text-sky-700 sm:px-4"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
