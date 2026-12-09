import Link from "next/link";
import { site } from "@/content/site";
import { ThemeToggle } from "./ThemeToggle";

const github = site.socials.find((s) => s.label === "GitHub")!;
const linkedin = site.socials.find((s) => s.label === "LinkedIn")!;

export function SiteHeader() {
  return (
    <header className="narrow flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3 pt-10 text-sm sm:pt-14">
      <Link href="/" className="font-medium tracking-tight">
        {site.name}
      </Link>
      <nav aria-label="Site" className="flex items-baseline gap-4 text-[var(--muted)] sm:gap-5">
        <Link href="/work" className="quiet-link">
          Work
        </Link>
        <a href={github.href} target="_blank" rel="noopener noreferrer me" className="quiet-link">
          GitHub
        </a>
        <a href={linkedin.href} target="_blank" rel="noopener noreferrer me" className="quiet-link">
          LinkedIn
        </a>
        <ThemeToggle />
      </nav>
    </header>
  );
}
