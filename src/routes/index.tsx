import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SiteLayout } from "@/components/site-layout";
import { Reveal } from "@/components/reveal";
import { BrandIcon } from "@/components/brand-icons";
import { IMAGES, hobbies, profile, socials, wa } from "@/lib/site-data";
import { HackBooking } from "@/components/hack-booking";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LACZEK — Titus LaCzek | Producer, Developer & Security" },
      {
        name: "description",
        content:
          "LACZEK is the portfolio of Titus LaCzek — music production, web development, security courses, psychology and intel work. See projects and contact him directly.",
      },
      { property: "og:title", content: "LACZEK — Titus LaCzek" },
      {
        property: "og:description",
        content:
          "Portfolio of Titus LaCzek: music production, web development, security courses and psychology.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://laczek.dpdns.org/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://laczek.dpdns.org/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          "@id": "https://laczek.dpdns.org/#profilepage",
          name: "LACZEK — Portfolio of Titus LaCzek",
          url: "https://laczek.dpdns.org/",
          isPartOf: { "@id": "https://laczek.dpdns.org/#website" },
          mainEntity: { "@id": "https://laczek.dpdns.org/#person" },
        }),
      },
    ],
  }),
  component: Index,
});

const marquee = [
  "Music Production",
  "Web Development",
  "Security",
  "Psychology",
  "Intel",
  "LACZEK",
];

const selectedWork = [
  {
    n: "01",
    title: "LaCzek Stream",
    meta: ["Web experience", "Design & build"],
    image: IMAGES.techMeme,
    href: "https://laczekstream.qzz.io",
    span: "md:col-span-2",
  },
  {
    n: "02",
    title: "Studio Sessions",
    meta: ["Music production", "Mixing"],
    image: IMAGES.studio,
    href: wa("Hello LaCzek, I want to make music with you."),
    span: "",
  },
  {
    n: "03",
    title: "Night Desk",
    meta: ["Security", "Courses on Telegram"],
    image: IMAGES.hackerDesk,
    href: "https://t.me/sfw_czek",
    span: "",
  },
  {
    n: "04",
    title: "Signal & Silence",
    meta: ["Psychology", "Intel"],
    image: IMAGES.figureSofa,
    href: wa("Hello LaCzek, I would like to talk."),
    span: "md:col-span-2",
  },
];

const process = [
  { n: "01", title: "Listen", text: "I get the brief, the mood and the deadline before anything else." },
  { n: "02", title: "Shape", text: "Sketch the sound, the layout or the system until the idea is sharp." },
  { n: "03", title: "Build", text: "Late nights, clean work — tracks, sites and systems that hold up." },
  { n: "04", title: "Deliver", text: "Ship it, tune it, and stay reachable after the handover." },
];

function Index() {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative">
        <div className="aura-hero relative overflow-hidden">
          <div className="relative px-5 pt-12 md:px-10 md:pt-16">
            <p className="eyebrow">Kampala, Uganda — Est. 2007</p>

            <h1 className="editorial-title mt-4 text-[17vw] leading-[0.82] text-foreground md:text-[9vw]">
              <span className="block">Titus</span>
              <span className="block text-aura">LaCzek</span>
            </h1>
            <p className="mt-4 max-w-md text-sm uppercase tracking-[0.2em] text-muted-foreground">
              Music · Code · Security · Mind
            </p>

            <div className="relative mt-6">
              <div className="ink-blot pointer-events-none absolute left-1/2 top-1/4 h-64 w-64 -translate-x-1/2 md:h-[26rem] md:w-[26rem]" />
              <div className="relative grid gap-8 md:grid-cols-[1fr_minmax(0,34%)] md:items-end">
                <div className="relative z-10 flex justify-center md:justify-start">
                  <img
                    src={IMAGES.portrait}
                    alt="Titus LaCzek holding a camcorder"
                    className="float-soft w-[74%] max-w-[300px] drop-shadow-[0_30px_70px_rgba(0,0,0,0.65)] md:w-[86%] md:max-w-[460px]"
                  />
                </div>

                <div className="relative z-20 pb-10 md:pb-16">
                  <h2 className="text-3xl tracking-wide md:text-4xl">
                    Built in the dark <span className="text-primary">✦</span>
                  </h2>
                  <p className="mt-4 max-w-sm text-sm leading-relaxed text-foreground/70">
                    I make music, build websites and teach security. 18, born in Uganda
                    to a South African dad and a Muganda mom — one standard across
                    everything I touch.
                  </p>
                  <p className="eyebrow mt-6">Based in Kampala, Uganda</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      to="/projects"
                      className="rounded-full bg-foreground px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-background transition-transform duration-300 hover:-translate-y-0.5"
                    >
                      My work
                    </Link>
                    <a
                      href={wa("Hello LaCzek")}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-white/25 px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] transition-colors hover:border-primary hover:text-primary"
                    >
                      Hire me
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="overflow-hidden border-y border-border/60 py-4">
        <div className="marquee-track flex w-max gap-8 whitespace-nowrap">
          {[...marquee, ...marquee].map((m, i) => (
            <span
              key={`${m}-${i}`}
              className="font-display text-xl font-extrabold uppercase tracking-tight text-foreground/25 md:text-3xl"
            >
              {m} <span className="text-primary">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Selected work — magazine grid */}
      <section className="px-5 py-12 md:px-8 md:py-16">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-4xl md:text-5xl">
            The Work <span className="text-primary">↘</span>
          </h2>
          <p className="eyebrow max-w-[16rem] text-right">Things I built and bring to life</p>
        </div>

        <div className="mt-8 grid gap-3 md:grid-cols-3">
          {selectedWork.map((w, i) => (
            <Reveal key={w.n} delay={i * 80} className={w.span}>
              <a
                href={w.href}
                target="_blank"
                rel="noreferrer"
                className="mag-tile group flex h-full flex-col justify-between rounded-2xl p-5 md:p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-display text-sm tracking-[0.2em] text-primary">{w.n}</p>
                    <h3 className="mt-2 text-3xl md:text-4xl">{w.title}</h3>
                    <ul className="mt-3 space-y-0.5 text-xs uppercase tracking-[0.16em] text-muted-foreground">
                      {w.meta.map((m) => (
                        <li key={m}>{m}</li>
                      ))}
                    </ul>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
                </div>
                <div className="mt-6 overflow-hidden rounded-xl">
                  <img
                    src={w.image}
                    alt={w.title}
                    loading="lazy"
                    className="tile-media h-44 w-full object-cover md:h-52"
                  />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Socials strip */}
      <section className="px-5 py-10 md:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Find me across the internet
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 font-display text-sm font-bold transition-colors hover:text-primary md:text-base"
              >
                <BrandIcon name={s.icon} className="h-4 w-4 md:h-5 md:w-5" />
                {s.handle}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Disciplines + process — two-column editorial block */}
      <section className="px-5 pb-12 md:px-8 md:pb-16">
        <div className="grid gap-3 lg:grid-cols-2">
          <Reveal variant="left">
            <div className="aura-plate h-full rounded-2xl p-6 md:p-8">
              <h2 className="text-3xl md:text-4xl">
                What I Do <span className="text-primary">↘</span>
              </h2>
              <ul className="mt-6 divide-y divide-white/10">
                {hobbies.map((h) => (
                  <li key={h.slug} className="flex items-center gap-4 py-4">
                    <img
                      src={h.image}
                      alt={`${h.title} emblem`}
                      loading="lazy"
                      className="h-12 w-12 shrink-0 rounded-lg object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <h3 className="text-xl">{h.title}</h3>
                      <p className="mt-0.5 line-clamp-2 text-xs text-foreground/60">
                        {h.blurb}
                      </p>
                    </div>
                    <a
                      href={h.cta.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={h.cta.label}
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/20 transition-colors hover:border-primary hover:text-primary"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal variant="scale">
            <div className="aura-plate-cool h-full rounded-2xl p-6 md:p-8">
              <h2 className="text-3xl md:text-4xl">
                The Process <span className="text-primary">↘</span>
              </h2>
              <div className="mt-6 space-y-5">
                {process.map((p) => (
                  <div key={p.n} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                    <span className="font-display text-2xl text-primary">{p.n}</span>
                    <div>
                      <h3 className="text-xl">{p.title}</h3>
                      <p className="mt-1 text-xs text-foreground/60">{p.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 grid grid-cols-3 gap-2">
                {[
                  { src: IMAGES.studio, alt: "Music production session in FL Studio" },
                  { src: IMAGES.techMeme, alt: "LaCzek at the keyboard" },
                  { src: IMAGES.brain, alt: "Psychology — the mind behind the work" },
                ].map((img) => (
                  <img
                    key={img.alt}
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="h-24 w-full rounded-lg object-cover grayscale transition-all duration-500 hover:grayscale-0 md:h-28"
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Closing band */}
      <HackBooking />

      <section className="px-5 pb-14 md:px-8">
        <Reveal>
          <div className="aura-plate overflow-hidden rounded-2xl p-6 md:p-10">
            <div className="grid gap-8 md:grid-cols-[1.2fr_minmax(0,1fr)] md:items-end">
              <div>
                <h2 className="text-5xl leading-[0.85] md:text-7xl">
                  Let's Create
                  <br />
                  Something
                  <br />
                  <span className="text-aura">Unforgettable</span>
                </h2>
                <p className="mt-5 max-w-md text-sm text-foreground/70">
                  Born {profile.born}, {profile.age} years old. {profile.nationality}.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={wa("Hello LaCzek, I would like to work with you.")}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    <BrandIcon name="whatsapp" className="h-4 w-4" />
                    Get in touch
                  </a>
                  <Link
                    to="/about"
                    className="inline-flex rounded-full border border-white/25 px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] transition-colors hover:border-primary hover:text-primary"
                  >
                    My story
                  </Link>
                </div>
              </div>
              <div className="flex justify-center md:justify-end">
                <img
                  src={IMAGES.figureSofa}
                  alt="Silhouetted figure seated on a dark sofa"
                  loading="lazy"
                  className="w-[70%] max-w-[280px] drop-shadow-[0_30px_60px_rgba(0,0,0,0.7)] md:w-full"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </SiteLayout>
  );
}
