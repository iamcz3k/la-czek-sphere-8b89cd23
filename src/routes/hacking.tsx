import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-layout";
import { Reveal } from "@/components/reveal";
import { HackBooking } from "@/components/hack-booking";
import { BrandIcon } from "@/components/brand-icons";
import { IMAGES, wa } from "@/lib/site-data";

export const Route = createFileRoute("/hacking")({
  head: () => ({
    meta: [
      { title: "Book A Hacker — LACZEK | Titus LaCzek" },
      {
        name: "description",
        content:
          "Book a hacking job with Titus LaCzek. Pick the app you need work on and the request opens straight in WhatsApp.",
      },
      { property: "og:title", content: "Book A Hacker — LACZEK" },
      {
        property: "og:description",
        content:
          "Pick an app, tap it, and the job request opens in WhatsApp. Courses and private jobs handled directly.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://laczek.dpdns.org/hacking" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://laczek.dpdns.org/hacking" }],
  }),
  component: Hacking,
});

const steps = [
  { n: "01", title: "Pick the app", text: "Tap the app you need work on from the grid below." },
  { n: "02", title: "Send the message", text: "WhatsApp opens with the request already written." },
  { n: "03", title: "We agree terms", text: "I reply with what is possible, the time frame and the price." },
];

function Hacking() {
  return (
    <SiteLayout>
      <section className="aura-hero px-5 py-16 md:px-8 md:py-20">
        <p className="eyebrow">Security desk</p>
        <h1 className="mt-3 text-6xl leading-[0.85] md:text-8xl">
          Book A<br />
          <span className="text-aura">Hacker</span>
        </h1>
        <p className="mt-6 max-w-xl text-muted-foreground">
          Account recovery, access work and private security jobs. Everything is arranged
          on WhatsApp — no other channel.
        </p>
        <a
          href={wa("Hello LaCzek, I want to book a hacking job.")}
          target="_blank"
          rel="noreferrer"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5"
        >
          <BrandIcon name="whatsapp" className="h-4 w-4" />
          Message me now
        </a>
      </section>

      <HackBooking />

      <section className="px-5 pb-14 md:px-8">
        <div className="grid gap-3 md:grid-cols-[1.2fr_minmax(0,1fr)]">
          <Reveal>
            <div className="aura-plate h-full rounded-2xl p-6 md:p-8">
              <h2 className="text-3xl md:text-4xl">How it works</h2>
              <div className="mt-6 space-y-5">
                {steps.map((s) => (
                  <div key={s.n} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                    <span className="font-display text-2xl text-primary">{s.n}</span>
                    <div>
                      <h3 className="text-xl">{s.title}</h3>
                      <p className="mt-1 text-xs text-foreground/60">{s.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={80} variant="scale">
            <div className="mag-tile h-full overflow-hidden rounded-2xl p-6 md:p-8">
              <h2 className="text-3xl md:text-4xl">Courses</h2>
              <p className="mt-3 text-sm text-muted-foreground">
                Private one-on-one hacking lessons, from the basics to real tooling.
                Same booking route — WhatsApp.
              </p>
              <img
                src={IMAGES.hackerDesk}
                alt="Hooded figure working at a desk with three monitors"
                loading="lazy"
                className="mt-6 h-44 w-full rounded-xl object-cover md:h-52"
              />
              <a
                href={wa("Hello LaCzek, I am interested in your hacking courses.")}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex rounded-full border border-white/25 px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] transition-colors hover:border-primary hover:text-primary"
              >
                Book a course
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}