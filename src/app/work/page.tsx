import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description: `Projects by ${site.name}, newest first.`,
  alternates: { canonical: "/work" },
};

export const revalidate = 3600;

export default async function WorkPage() {
  // Pazimo's three projects first, in this order; everything else newest first,
  // with projects from the same year keeping the order set in the admin.
  const PINNED = ["pazimo", "pazimo-mobile", "pazimo-organizer"];
  const rank = (slug: string) => (PINNED.includes(slug) ? PINNED.indexOf(slug) : PINNED.length);
  const projects = [...(await getProjects())].sort((a, b) => rank(a.slug) - rank(b.slug) || Number(b.year) - Number(a.year));

  return (
    <article className="narrow pt-20 sm:pt-28">
      <h1 className="sr-only">Work</h1>
      <ul className="space-y-8">
        {projects.map((p) => (
          <li key={p.slug}>
            <h2 className="font-serif text-[1.375rem] leading-snug">
              <Link href={`/work/${p.slug}`} className="title-link">
                {p.name}
              </Link>
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)]">
              {p.year} · {p.kind}
            </p>
          </li>
        ))}
      </ul>
    </article>
  );
}
