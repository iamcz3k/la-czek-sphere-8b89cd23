import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-layout";
import { Reveal } from "@/components/reveal";
import { BrandIcon } from "@/components/brand-icons";
import { IMAGES, hobbies, profile, socials, wa } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LA CZEK MD — Titus LaCzek | Producer, Developer, Hacker" },
      {
        name: "description",
        content:
          "Official site of Titus LaCzek (LA CZEK MD): music production, software development, hacking courses, psychology and more. Projects, socials and direct contact.",
      },
      { property: "og:title", content: "LA CZEK MD — Titus LaCzek | Producer, Developer, Hacker" },
      {
        property: "og:description",
        content:
          "Official site of Titus LaCzek (LA CZEK MD): music production, software development, hacking courses, psychology and more. Projects, socials and direct contact.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const disciplines = [
  { n: "#01", label: "Music Production" },
  { n: "#02", label: "Software Developing" },
  { n: "#03", label: "Hacking" },
  { n: "#04", label: "Psychology & Intel" },
];

function Index() {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="px-3 pb-3 md:px-6 md:pb-6">
        <div className="hero-warm relative overflow-hidden rounded-[24px] px-6 pb-8 pt-10 md:px-12 md:pb-10 md:pt-14">
          <img
            src={IMAGES.portrait}
            alt="Titus LaCzek filming with a camera"
            className="pointer-events-none absolute bottom-0 left-1/2 w-[300px] -translate-x-1/2 mix-blend-luminosity opacity-80 md:w-[440px]"
          />
          <div className="relative grid gap-8 md:grid-cols-2 md:items-start">
            <div>
              <p className="text-sm text-primary-foreground/80">Hey, I'm a</p>
              <h1 className="mt-2 text-[13vw] text-primary-foreground sm:text-6xl md:text-8xl">
                Creative
                <br />
                Technologist
              </h1>
            </div>
            <div className="md:pt-14 md:text-right">
              <p className="font-display text-lg font-bold text-primary-foreground md:text-2xl">
                Sound, code and quiet intelligence.
              </p>
              <p className="mt-3 text-sm text-primary-foreground/75">
                I'm {profile.name} — 18, born in Uganda to a South African dad and a
                Muganda mom. I produce music, build websites and teach security.
              </p>
              <div className="mt-6 flex flex-wrap gap-3 md:justify-end">
                <Link
                  to="/projects"
                  className="rounded-full bg-background px-6 py-3 text-sm font-semibold text-foreground transition-opacity hover:opacity-90"
                >
                  See my work
                </Link>
                <a
                  href={wa("Hello LaCzek")}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-primary-foreground/40 px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
                >
                  Hire me
                </a>
              </div>
            </div>
          </div>

          <div className="relative mt-[240px] grid grid-cols-2 gap-6 md:mt-40 md:grid-cols-4">
            {disciplines.map((d) => (
              <div key={d.n}>
                <p className="text-xs font-semibold text-primary-foreground">{d.n}</p>
                <p className="mt-1 text-sm text-primary-foreground/80">{d.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Socials strip */}
      <section className="px-5 py-10 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="max-w-[10rem] text-xs font-semibold text-muted-foreground">
            Find me across the internet
          </p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 font-display text-base font-bold transition-colors hover:text-primary"
              >
                <BrandIcon name={s.icon} className="h-5 w-5" />
                {s.handle}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Behind the work */}
      <section className="px-5 py-14 md:px-8">
        <Reveal>
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <p className="font-display text-lg font-bold text-primary">Behind the Work</p>
              <h2 className="mt-4 text-4xl md:text-5xl">
                Shaping Sound, Code
                <br />
                And Clean Systems
              </h2>
            </div>
            <div>
              <p className="font-display text-xl font-bold md:text-2xl">
                I build things that feel effortless — tracks, websites and systems that
                just work.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-6">
                <span className="text-sm text-muted-foreground">
                  Let's build something
                  <br />
                  together
                </span>
                <a
                  href={wa("Hello LaCzek, I would like to work with you.")}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-primary py-2 pl-5 pr-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  <BrandIcon name="whatsapp" className="h-4 w-4" />
                  Get in touch
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            { src: IMAGES.studio, alt: "Music production session in FL Studio" },
            { src: IMAGES.techMeme, alt: "LaCzek at the keyboard — tech and hacking" },
            { src: IMAGES.brain, alt: "Psychology — the mind behind the work" },
          ].map((img, i) => (
            <Reveal key={img.alt} delay={i * 80}>
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="h-64 w-full rounded-2xl bg-secondary object-cover grayscale transition-all duration-500 hover:grayscale-0"
              />
            </Reveal>
          ))}
        </div>
      </section>

      {/* What I do */}
      <section className="px-5 py-14 md:px-8">
        <h2 className="text-4xl md:text-5xl">What I Do</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {hobbies.map((h, i) => (
            <Reveal key={h.slug} delay={i * 70}>
              <article className="flex h-full flex-col rounded-2xl bg-card p-6">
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

      {/* Closing */}
      <section className="px-5 py-14 md:px-8">
        <Reveal>
          <div className="rounded-2xl bg-card p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl">{profile.name}</h2>
            <p className="mt-3 max-w-lg text-sm text-muted-foreground">
              Born {profile.born}, {profile.age} years old. {profile.nationality}.
            </p>
            <Link
              to="/about"
              className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Read my full story
            </Link>
          </div>
        </Reveal>
      </section>
    </SiteLayout>
  );
}
