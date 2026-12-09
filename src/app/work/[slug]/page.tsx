import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectCover } from "@/components/ProjectCover";
import { getProjectImages, getProjectLogos, getProjectScreenshots } from "@/lib/projectImages";
import { getProjects } from "@/lib/projects";
import { Slideshow } from "@/components/Slideshow";

export const revalidate = 3600;

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = (await getProjects()).find((p) => p.slug === slug);
  if (!project) return {};
  return { title: project.name, description: project.summary, alternates: { canonical: `/work/${project.slug}` } };
}

function Heading({ children }: { children: React.ReactNode }) {
  return <h2 className="section-title mt-16">{children}</h2>;
}

export default async function CaseStudy({ params }: Params) {
  const { slug } = await params;
  const projects = await getProjects();
  const i = projects.findIndex((p) => p.slug === slug);
  if (i === -1) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const [images, logos, screenshots] = await Promise.all([getProjectImages(), getProjectLogos(), getProjectScreenshots(p.slug)]);
  const image = images[p.slug];
  const logo = logos[p.slug];

  const links = [
    p.links.live && { href: p.links.live, label: p.links.liveLabel ?? p.links.live.replace(/^https?:\/\//, "").replace(/\/$/, "") },
    p.links.playStore && { href: p.links.playStore, label: "Google Play" },
    p.links.appStore && { href: p.links.appStore, label: "App Store" },
    p.links.code && { href: p.links.code, label: "Source code" },
  ].filter((l): l is { href: string; label: string } => !!l);

  const facts = [
    ["Role", p.role],
    ["When", p.period ?? p.year],
    ["Built with", p.stack.join(", ")],
  ].filter(([, v]) => v);

  return (
    <article className="narrow pt-16 sm:pt-20">
      <Link href="/work" className="quiet-link text-sm text-[var(--muted)]">
        ← Work
      </Link>

      <header className="mt-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {logo && <img src={logo} alt="" className="mb-6 size-12 rounded-xl object-contain" />}
        <p className="text-sm text-[var(--muted)]">{p.kind}</p>
        <h1 className="mt-2 font-serif text-[clamp(2.25rem,6vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.02em]">{p.name}</h1>
        <p className="prose-plain mt-6 text-[1.25rem] leading-[1.6]">{p.summary}</p>

        {links.length > 0 && (
          <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="underline decoration-[var(--faint)] underline-offset-4 transition-colors hover:decoration-current">
                {l.label} ↗
              </a>
            ))}
          </p>
        )}

        <dl className="mt-10 grid grid-cols-1 gap-x-6 gap-y-3 border-t border-[var(--line)] pt-6 text-sm sm:grid-cols-[7rem_1fr]">
          {facts.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="text-[var(--muted)]">{k}</dt>
              <dd className="-mt-2 sm:mt-0">{v}</dd>
            </div>
          ))}
        </dl>
      </header>

      {image && (
        <div className="mt-12 overflow-hidden rounded-lg">
          <ProjectCover project={p} image={image} fit="natural" />
        </div>
      )}

      {p.story.map((s) => (
        <section key={s.heading}>
          <Heading>{s.heading}</Heading>
          <p className="prose-plain mt-5">{s.body}</p>
        </section>
      ))}

      {p.features?.length ? (
        <section>
          <Heading>What I built</Heading>
          <div className="mt-6 space-y-10">
            {p.features.map((f) => (
              <div key={f.group}>
                <h3 className="font-serif text-[1.25rem]">{f.group}</h3>
                <ul className="prose-plain mt-3 list-disc space-y-2 pl-5 marker:text-[var(--faint)]">
                  {f.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      ) : (
        p.highlights.length > 0 && (
          <section>
            <Heading>What it does</Heading>
            <ul className="prose-plain mt-5 list-disc space-y-2 pl-5 marker:text-[var(--faint)]">
              {p.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </section>
        )
      )}

      {screenshots.length > 0 && (
        <section>
          <Heading>Screenshots</Heading>
          <Slideshow images={screenshots.map((s) => s.url)} name={p.name} className="mt-6" />
        </section>
      )}

      {next.slug !== p.slug && (
        <p className="mt-20 border-t border-[var(--line)] pt-6 text-sm text-[var(--muted)]">
          Next:{" "}
          <Link href={`/work/${next.slug}`} className="title-link text-[var(--fg)]">
            {next.name}
          </Link>
        </p>
      )}
    </article>
  );
}
