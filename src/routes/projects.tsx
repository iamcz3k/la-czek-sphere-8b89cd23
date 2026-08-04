import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-layout";
import { Reveal } from "@/components/reveal";
import { IMAGES, tg, wa } from "@/lib/site-data";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects & Work — LACZEK" },
      {
        name: "description",
        content:
          "Websites, music and security work by Titus LaCzek. Visit LaCzek Stream, book a beat, or request a private job.",
      },
      { property: "og:title", content: "Projects & Work — LACZEK" },
      {
        property: "og:description",
        content: "See LaCzek Stream and other work by Titus LaCzek, or hire him directly.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://laczek.dpdns.org/projects" },
    ],
    links: [{ rel: "canonical", href: "https://laczek.dpdns.org/projects" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": "https://laczek.dpdns.org/projects#collection",
          name: "Projects & Work — LACZEK",
          url: "https://laczek.dpdns.org/projects",
          isPartOf: { "@id": "https://laczek.dpdns.org/#website" },
          about: { "@id": "https://laczek.dpdns.org/#person" },
          mainEntity: {
            "@type": "ItemList",
            name: "Portfolio of Titus LaCzek",
            itemListOrder: "https://schema.org/ItemListOrderDescending",
            numberOfItems: 3,
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                item: {
                  "@type": "WebSite",
                  name: "LaCzek Stream",
                  url: "https://laczekstream.qzz.io",
                  description:
                    "A streaming website designed and built from scratch by Titus LaCzek.",
                  image: "https://laczek.dpdns.org/images/tech-meme.png",
                  author: { "@id": "https://laczek.dpdns.org/#person" },
                },
              },
              {
                "@type": "ListItem",
                position: 2,
                item: {
                  "@type": "CreativeWork",
                  name: "Studio Sessions",
                  genre: "Music production",
                  description:
                    "Original beats, arrangements and mixes produced by Titus LaCzek.",
                  image: "https://laczek.dpdns.org/images/studio.jpg",
                  creator: { "@id": "https://laczek.dpdns.org/#person" },
                },
              },
              {
                "@type": "ListItem",
                position: 3,
                item: {
                  "@type": "Course",
                  name: "Security & Hacking Courses",
                  description:
                    "Private security and hacking courses arranged on Telegram only.",
                  provider: { "@id": "https://laczek.dpdns.org/#person" },
                  hasCourseInstance: {
                    "@type": "CourseInstance",
                    courseMode: "online",
                    courseWorkload: "PT2H",
                  },
                },
              },
            ],
          },
        }),
      },
    ],
  }),
  component: Projects,
});

const work = [
  {
    title: "LaCzek Stream",
    image: IMAGES.techMeme,
    tag: "Web project — live",
    text: "A streaming website I designed and built from scratch. Currently my flagship live project.",
    cta: { label: "Visit laczekstream.qzz.io", href: "https://laczekstream.qzz.io" },
  },
  {
    title: "Studio Sessions",
    image: IMAGES.studio,
    tag: "Music production",
    text: "Original beats, arrangements and mixes. Want a track together? Send me a message and we start.",
    cta: {
      label: "Make music with me",
      href: wa("Hello LaCzek, I want to make music with you."),
    },
  },
  {
    title: "Security & Hacking Courses",
    image: IMAGES.hacker,
    tag: "Private — Telegram only",
    text: "Courses and private jobs. All arrangements are handled on Telegram, nowhere else.",
    cta: {
      label: "Contact on Telegram",
      href: tg("Hello LaCzek, I am interested in your hacking courses."),
    },
  },
];

function Projects() {
  return (
    <SiteLayout>
      <section className="px-5 py-16 md:px-8">
        <p className="eyebrow">Portfolio</p>
        <h1 className="mt-3 text-6xl md:text-8xl">My Work</h1>
        <p className="mt-6 max-w-2xl text-muted-foreground">
          Want to see what I've built, or want me to build something for you? Start here.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {work.map((w, i) => (
            <Reveal key={w.title} delay={i * 80}>
              <article className="mag-tile flex h-full flex-col rounded-2xl p-6">
                <img
                  src={w.image}
                  alt={w.title}
                  className="h-40 w-full rounded-xl bg-secondary object-cover"
                  loading="lazy"
                />
                <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
                  {w.tag}
                </p>
                <h2 className="mt-2 text-3xl">{w.title}</h2>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{w.text}</p>
                <a
                  href={w.cta.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex justify-center rounded-full border border-border px-5 py-3 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
                >
                  {w.cta.label}
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}