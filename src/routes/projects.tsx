import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-layout";
import { Reveal } from "@/components/reveal";
import { IMAGES, tg, wa } from "@/lib/site-data";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects & Work — LA CZEK MD" },
      {
        name: "description",
        content:
          "Websites, music and security work by Titus LaCzek. Visit LaCzek Stream, book a beat, or request a private job.",
      },
      { property: "og:title", content: "Projects & Work — LA CZEK MD" },
      {
        property: "og:description",
        content: "See LaCzek Stream and other work by Titus LaCzek, or hire him directly.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Projects,
});

const work = [
  {
    title: "LaCzek Stream",
    image: IMAGES.filmmaker,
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
      <section className="mx-auto max-w-6xl px-5 py-20">
        <p className="text-xs uppercase tracking-[0.35em] text-primary">Portfolio</p>
        <h1 className="mt-4 text-5xl md:text-6xl">My Work</h1>
        <p className="mt-6 max-w-2xl text-muted-foreground">
          Want to see what I've built, or want me to build something for you? Start here.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {work.map((w, i) => (
            <Reveal key={w.title} delay={i * 80}>
              <article className="flex h-full flex-col rounded-lg matte-panel p-6">
                <img
                  src={w.image}
                  alt={w.title}
                  className="h-40 w-full rounded-md object-cover"
                  loading="lazy"
                />
                <p className="mt-5 text-xs uppercase tracking-widest text-primary">
                  {w.tag}
                </p>
                <h2 className="mt-2 text-2xl">{w.title}</h2>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{w.text}</p>
                <a
                  href={w.cta.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex justify-center rounded-md border border-border px-4 py-3 text-xs font-semibold uppercase tracking-widest transition-colors hover:border-primary hover:text-primary"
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