import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-layout";
import { Reveal } from "@/components/reveal";
import { BrandIcon } from "@/components/brand-icons";
import { IMAGES, socials, tg, wa } from "@/lib/site-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Socials — LA CZEK MD" },
      {
        name: "description",
        content:
          "Reach Titus LaCzek on WhatsApp (+256 704 232 796), Telegram @sfw_czek, Instagram @iamczek, X @iam_czek, Twitch @iamcz3k and TikTok @iamczek.",
      },
      { property: "og:title", content: "Contact & Socials — LA CZEK MD" },
      {
        property: "og:description",
        content: "All the ways to reach Titus LaCzek — WhatsApp is free and always open.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-6xl px-5 py-20">
        <p className="text-xs uppercase tracking-[0.35em] text-primary">Contact</p>
        <h1 className="mt-4 text-5xl md:text-6xl">Find Me</h1>
        <p className="mt-6 max-w-2xl text-muted-foreground">
          Tap any handle to open my profile. WhatsApp opens a free chat with me directly.
        </p>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {socials.map((s, i) => (
            <Reveal key={s.name} delay={i * 60}>
              <a
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="flex h-full items-center gap-4 rounded-lg matte-panel px-5 py-5 transition-colors hover:border-primary"
              >
                <BrandIcon name={s.icon} className="h-8 w-8 text-primary" />
                <span>
                  <span className="block text-xs uppercase tracking-widest text-muted-foreground">
                    {s.name}
                  </span>
                  <span className="block text-lg">{s.handle}</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          <Reveal>
            <div className="rounded-lg matte-panel p-8">
              <img
                src={IMAGES.studio}
                alt="Music production session"
                className="h-36 w-full rounded-md object-cover"
                loading="lazy"
              />
              <h2 className="mt-5 text-2xl">Book a music session</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Opens WhatsApp with a ready message.
              </p>
              <a
                href={wa("Hello LaCzek, I want to make music with you.")}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex rounded-md bg-primary px-5 py-3 text-xs font-semibold uppercase tracking-widest text-primary-foreground transition-opacity hover:opacity-90"
              >
                Message on WhatsApp
              </a>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="rounded-lg matte-panel p-8">
              <img
                src={IMAGES.hacker}
                alt="Hacking courses"
                className="h-36 w-full rounded-md object-contain"
                loading="lazy"
              />
              <h2 className="mt-5 text-2xl">Hacking courses & jobs</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Telegram only — @sfw_czek.
              </p>
              <a
                href={tg("Hello LaCzek, I am interested in your hacking courses.")}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex rounded-md border border-border px-5 py-3 text-xs font-semibold uppercase tracking-widest transition-colors hover:border-primary hover:text-primary"
              >
                Message on Telegram
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}