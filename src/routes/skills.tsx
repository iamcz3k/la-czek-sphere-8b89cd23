import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-layout";
import { Reveal } from "@/components/reveal";
import { hobbies } from "@/lib/site-data";
import { HackBooking } from "@/components/hack-booking";
import { TechStack } from "@/components/tech-stack";

export const Route = createFileRoute("/skills")({
  head: () => ({
    meta: [
      { title: "What I Do — Music, Code, Hacking & Psychology | LACZEK" },
      {
        name: "description",
        content:
          "Titus LaCzek's crafts: music production, software development, hacking courses, psychology and intelligence work — with direct booking links.",
      },
      { property: "og:title", content: "What I Do — LACZEK" },
      {
        property: "og:description",
        content:
          "Book music sessions, websites, hacking courses or a consult with Titus LaCzek.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://laczek.dpdns.org/skills" },
    ],
    links: [{ rel: "canonical", href: "https://laczek.dpdns.org/skills" }],
  }),
  component: Skills,
});

function Skills() {
  return (
    <SiteLayout>
      <section className="px-5 py-16 md:px-8">
        <p className="eyebrow">Hobbies & Craft</p>
        <h1 className="mt-3 text-5xl md:text-6xl">What I Do</h1>
        <p className="mt-6 max-w-2xl text-muted-foreground">
          Five disciplines, one standard. Pick the one you need and reach me on the channel
          listed under it.
        </p>

        <div className="mt-12 space-y-6">
          {hobbies.map((h, i) => (
            <Reveal key={h.slug} delay={i * 60}>
              <article className="mag-tile grid items-center gap-6 rounded-2xl p-6 md:grid-cols-[auto_1fr_auto] md:p-8">
                <img
                  src={h.image}
                  alt={`${h.title} emblem`}
                  className="h-24 w-24 rounded-xl object-cover"
                  loading="lazy"
                />
                <div>
                  <h2 className="text-2xl md:text-3xl">{h.title}</h2>
                  <p className="mt-2 text-sm text-muted-foreground">{h.blurb}</p>
                </div>
                <a
                  href={h.cta.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  {h.cta.label}
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <TechStack />

      <HackBooking />
    </SiteLayout>
  );
}