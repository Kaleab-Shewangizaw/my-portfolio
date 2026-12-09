import Link from "next/link";
import { projects as builtIn, site, timeline } from "@/content/site";
import { getProjects } from "@/lib/projects";

export const revalidate = 3600;

// The project behind "Currently exploring".
const EXPLORING = "rust-proxy";

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mt-20 scroll-mt-10">
      <h2 id={`${id}-title`} className="section-title">
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default async function Home() {
  const projects = await getProjects();
  const bySlug = new Map(projects.map((p) => [p.slug, p]));
  // Link the case study while it's published, otherwise the code.
  const rust = bySlug.get(EXPLORING);
  const rustHref = rust ? `/work/${rust.slug}` : builtIn.find((p) => p.slug === EXPLORING)?.links.code;
  const experience = timeline;

  return (
    <article className="narrow">
      {/* Introduction */}
      <header className="pt-20 sm:pt-28">
        <h1 className="font-serif text-[clamp(2.25rem,6vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.02em]">{site.name}</h1>
        <p className="mt-3 text-sm text-[var(--muted)]">
          {site.role} · {site.location}
        </p>
        <p className="prose-plain mt-8 text-[1.25rem] leading-[1.6]">
          I build web and mobile products end to end, from the first design to the servers they run on.
        </p>
      </header>

      <Section id="about" title="About">
        <div className="prose-plain">
          <p>
            I&apos;m the CTO of{" "}
            <a href="https://pazimo.com" target="_blank" rel="noopener noreferrer">
              Pazimo
            </a>
            , an event ticketing company in Addis Ababa, and its only engineer. I built the ticketing website, the phone app people buy
            tickets with, and the app event staff use to scan them at the door, and I run the servers behind all three. As of December
            2026, over 11K people have signed up and more than 35K tickets have been sold for 180+ events. Most ticketing sites
            don&apos;t accept the payment methods people in Ethiopia use, so the checkout is built around local payment options.
          </p>
          <p>
            On my own time I made{" "}
            <a href="https://tally.kalx.dev" target="_blank" rel="noopener noreferrer">
              Tally
            </a>
            , which gives Telegram channel creators a calendar of their posts, streaks on their own schedule, and stats for each post. It&apos;s
            a web app, a phone app and a Telegram bot, and all three share one tested core.
          </p>
          <p>
            At Prime Software I build websites and tools for clients. For Shrubs Marble &amp; Granite that meant a{" "}
            <a href="https://proforma.shrubsmarble.com" target="_blank" rel="noopener noreferrer">
              proforma system
            </a>{" "}
            where staff create price quotes and managers approve them, and a{" "}
            <a href="https://customer.shrubsmarble.com" target="_blank" rel="noopener noreferrer">
              tracking page
            </a>{" "}
            where customers follow their order from cutting to delivery. I also made a Telegram support bot for GojoHost.
          </p>
          <p>
            I also trained in problem solving at A2SV. What I care about most are the small details that make an app feel easy to use.
          </p>
          <p>
            Everything I&apos;ve built is on my <Link href="/work">work page</Link>.
          </p>
        </div>
      </Section>

      <Section id="experience" title="Experience">
        <ol className="space-y-6">
          {experience.map((t) => (
            <li key={t.title + t.org} className="grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-[8.5rem_1fr]">
              <span className="text-sm tabular-nums text-[var(--muted)] sm:pt-[3px]">{t.period}</span>
              <div>
                <p>
                  <span className="font-medium">{t.title}</span>, {t.org}
                </p>
                <p className="mt-1 text-[var(--muted)]">{t.note}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="exploring" title="Currently exploring">
        <div className="prose-plain">
          <p>
            Rust and systems programming. I configure reverse proxies for Pazimo all the time, so I&apos;m learning Rust by{" "}
            {rustHref ? <a href={rustHref}>building the parts of one myself</a> : "building the parts of one myself"}. So far that&apos;s a
            tool that reads a list of backend servers from a config file, picks the next healthy one in turn, and logs every decision.
          </p>
        </div>
      </Section>
    </article>
  );
}
