import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-layout";
import { Reveal } from "@/components/reveal";
import { BrandIcon } from "@/components/brand-icons";
import { IMAGES, hobbies, profile, socials, wa } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LA CZEK V3 — Titus LaCzek | Producer, Developer & Security" },
      {
        name: "description",
        content:
          "LA CZEK V3 is the portfolio of Titus LaCzek — music production, web development, security courses, psychology and intel work. See projects and contact him directly.",
      },
      { property: "og:title", content: "LA CZEK V3 — Titus LaCzek" },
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
  }),
  component: Index,
});

const disciplines = [
  { n: "01", label: "Music Production" },
  { n: "02", label: "Software Developing" },
  { n: "03", label: "Hacking & Security" },
  { n: "04", label: "Psychology & Intel" },
];

const marquee = [
  "Music Production",
  "Web Development",
  "Security",
  "Psychology",
  "Intel",
  "LA CZEK V3",
];

function Index() {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="px-3 pb-4 md:px-6 md:pb-6">
        <div className="aura-hero glow-ring relative overflow-hidden rounded-[26px] px-4 pb-0 pt-10 md:rounded-[32px] md:px-12 md:pt-16">
          <div className="relative z-10 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-foreground/70">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Available for work
            </span>
            <h1 className="mt-5 text-[10.5vw] leading-[0.95] sm:text-6xl md:text-8xl">
              <span className="text-aura">Creative</span>
              <br />
              Technologist
            </h1>
            <p className="mt-5 max-w-md text-sm text-foreground/70 md:text-base">
              I'm {profile.name} — 18, born in Uganda to a South African dad and a Muganda
              mom. I produce music, build websites and teach security.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/projects"
                className="rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition-transform duration-300 hover:-translate-y-0.5"
              >
                See my work
              </Link>
              <a
                href={wa("Hello LaCzek")}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                Hire me
              </a>
            </div>
          </div>

          {/* Portrait — flows on mobile, overlaps on desktop */}
          <div className="relative z-0 mt-8 flex justify-center md:absolute md:bottom-0 md:right-6 md:mt-0 md:w-[38%] md:justify-end">
            <img
              src={IMAGES.portrait}
              alt="Titus LaCzek holding a camcorder"
              className="float-soft w-[78%] max-w-[320px] drop-shadow-[0_25px_60px_rgba(0,0,0,0.6)] md:w-full md:max-w-none"
            />
          </div>

          <div className="relative z-10 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-white/10 py-6 md:grid-cols-4 md:py-8">
            {disciplines.map((d) => (
              <div key={d.n}>
                <p className="font-display text-sm font-extrabold text-primary">#{d.n}</p>
                <p className="mt-1 text-xs text-foreground/70 md:text-sm">{d.label}</p>
              </div>
            ))}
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

      {/* Aura feature — sofa figure */}
      <section className="px-3 py-8 md:px-6 md:py-12">
        <Reveal variant="scale">
          <div className="aura-plate overflow-hidden rounded-[26px] p-6 md:p-12">
            <div className="grid gap-8 md:grid-cols-2 md:items-center">
              <div>
                <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-primary">
                  Behind the work
                </p>
                <h2 className="mt-4 text-4xl md:text-5xl">
                  Shaping Sound, Code
                  <br />
                  And Clean Systems
                </h2>
                <p className="mt-5 max-w-md text-sm text-foreground/75">
                  I build things that feel effortless — tracks, websites and systems that
                  just work. Quiet on the outside, sharp underneath.
                </p>
                <a
                  href={wa("Hello LaCzek, I would like to work with you.")}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary py-3 pl-5 pr-6 text-sm font-semibold text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <BrandIcon name="whatsapp" className="h-4 w-4" />
                  Get in touch
                </a>
              </div>
              <div className="relative flex justify-center">
                <img
                  src={IMAGES.figureSofa}
                  alt="Silhouetted figure seated on a dark sofa"
                  loading="lazy"
                  className="w-[80%] max-w-[340px] drop-shadow-[0_30px_60px_rgba(0,0,0,0.7)] md:w-full"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Tech / hacking aura plate */}
      <section className="px-3 pb-8 md:px-6 md:pb-12">
        <Reveal variant="left">
          <div className="aura-plate-cool overflow-hidden rounded-[26px] p-6 md:p-12">
            <div className="grid gap-8 md:grid-cols-2 md:items-center">
              <div className="order-2 md:order-1 flex justify-center">
                <img
                  src={IMAGES.hackerDesk}
                  alt="Hooded figure working at a multi-monitor desk"
                  loading="lazy"
                  className="w-full max-w-[420px] drop-shadow-[0_30px_60px_rgba(0,0,0,0.7)]"
                />
              </div>
              <div className="order-1 md:order-2">
                <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-primary">
                  Code & Security
                </p>
                <h2 className="mt-4 text-4xl md:text-5xl">Built Late, Built Right</h2>
                <p className="mt-5 max-w-md text-sm text-foreground/75">
                  Websites, web apps and security work. Courses and private jobs are
                  arranged on Telegram only.
                </p>
                <Link
                  to="/skills"
                  className="mt-7 inline-flex rounded-full border border-white/25 px-6 py-3 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
                >
                  What I do →
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* What I do */}
      <section className="px-5 py-10 md:px-8 md:py-14">
        <h2 className="text-4xl md:text-5xl">What I Do</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {hobbies.map((h, i) => (
            <Reveal key={h.slug} delay={i * 70}>
              <article className="glass-card flex h-full flex-col rounded-2xl p-6">
                <img
                  src={h.image}
                  alt={`${h.title} icon`}
                  className="h-12 w-12 rounded-xl object-cover"
                  loading="lazy"
                />
                <h3 className="mt-5 text-2xl">{h.title}</h3>
                <p className="mt-3 flex-1 text-sm text-muted-foreground">{h.blurb}</p>
                <a
                  href={h.cta.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 text-sm font-semibold text-primary hover:underline"
                >
                  {h.cta.label} →
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="px-5 pb-10 md:px-8 md:pb-14">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { src: IMAGES.studio, alt: "Music production session in FL Studio" },
            { src: IMAGES.techMeme, alt: "LaCzek at the keyboard — tech and hacking" },
            { src: IMAGES.brain, alt: "Psychology — the mind behind the work" },
          ].map((img, i) => (
            <Reveal key={img.alt} delay={i * 80} variant="scale">
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="h-52 w-full rounded-2xl bg-secondary object-cover grayscale transition-all duration-500 hover:grayscale-0 md:h-64"
              />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Closing */}
      <section className="px-5 pb-14 md:px-8">
        <Reveal>
          <div className="aura-plate rounded-[26px] p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl">{profile.name}</h2>
            <p className="mt-3 max-w-lg text-sm text-foreground/70">
              Born {profile.born}, {profile.age} years old. {profile.nationality}.
            </p>
            <Link
              to="/about"
              className="mt-6 inline-flex rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition-transform duration-300 hover:-translate-y-0.5"
            >
              Read my full story
            </Link>
          </div>
        </Reveal>
      </section>
    </SiteLayout>
  );
}
