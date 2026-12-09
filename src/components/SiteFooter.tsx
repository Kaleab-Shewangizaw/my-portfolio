import { site } from "@/content/site";

export function SiteFooter() {
  const github = site.socials.find((s) => s.label === "GitHub")!;
  const linkedin = site.socials.find((s) => s.label === "LinkedIn")!;
  const links = [
    { label: "Email", href: `mailto:${site.email}`, external: false },
    { label: "Résumé", href: site.cv, external: true },
    { label: "GitHub", href: github.href, external: true },
    { label: "LinkedIn", href: linkedin.href, external: true },
  ];

  return (
    <footer className="narrow mt-28 pb-16 text-sm text-[var(--muted)]">
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 border-t border-[var(--line)] pt-6">
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="quiet-link">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}
