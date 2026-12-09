import Link from "next/link";
import { site } from "@/content/site";

const github = site.socials.find((s) => s.label === "GitHub")!;
const linkedin = site.socials.find((s) => s.label === "LinkedIn")!;

export function SiteHeader() {
  return (
    <header className="narrow flex items-baseline justify-between gap-6 pt-10 text-sm sm:pt-14">
      <Link href="/" className="font-medium tracking-tight">
        {site.name}
      </Link>
      <nav aria-label="Site" className="flex gap-5 text-[var(--muted)]">
        <Link href="/work" className="quiet-link">
          Work
        </Link>
        <a href={github.href} target="_blank" rel="noopener noreferrer me" className="quiet-link">
          GitHub
        </a>
        <a href={linkedin.href} target="_blank" rel="noopener noreferrer me" className="quiet-link">
          LinkedIn
        </a>
      </nav>
    </header>
  );
}
