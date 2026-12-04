import Link from "next/link";

const TABS = [
  { href: "/org/projects", label: "Student projects" },
  { href: "/org/projects/ideas", label: "Ideas and innovations" },
  { href: "/org/projects/sharing", label: "Knowledge sharing" },
  { href: "/org/projects/peers", label: "Peer mentoring" },
] as const;

/** Everything staff build and share lives under Projects, in four tabs. */
export function ProjectTabs({ active }: { active: (typeof TABS)[number]["href"] }) {
  return (
    <nav aria-label="Projects sections" className="mb-5 overflow-x-auto">
      <div className="ws-pill inline-flex min-w-max items-center gap-0.5 rounded-full p-1">
        {TABS.map((t) => (
          <Link key={t.href} href={t.href} aria-current={t.href === active ? "page" : undefined} className={`whitespace-nowrap rounded-full px-3.5 py-1.5 font-lp-body text-[13.5px] font-bold ${t.href === active ? "ws-thumb text-[var(--m-ink)]" : "text-[var(--m-muted)] hover:text-[var(--m-ink)]"}`}>
            {t.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
