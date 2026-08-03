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

function Index() {
  return (
    <SiteLayout>
      <section className="relative overflow-hidden">
        <div className="mx-auto flex max-w-6xl flex-col items-center px-5 py-24 text-center md:py-32">
          <img
            src={IMAGES.logo}
            alt="LA CZEK MD black hat logo"
            className="h-28 w-28 rounded-full object-cover ring-1 ring-border md:h-36 md:w-36"
          />
          <h1 className="mt-8 font-display text-5xl tracking-[0.18em] md:text-7xl">
            LA CZEK MD
          </h1>
          <p className="mt-3 text-sm uppercase tracking-[0.35em] text-primary">
            Titus LaCzek
          </p>
          <p className="mt-6 max-w-xl text-balance text-muted-foreground">
            18-year-old music producer, software developer, hacker, psychologist and
            observer. Born in Uganda to a South African dad and a Muganda mom.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link
              to="/projects"
              className="rounded-md bg-primary px-6 py-3 text-sm font-semibold uppercase tracking-widest text-primary-foreground transition-opacity hover:opacity-90"
            >
              See my work
            </Link>
            <Link
              to="/contact"
              className="rounded-md border border-border px-6 py-3 text-sm font-semibold uppercase tracking-widest transition-colors hover:border-primary hover:text-primary"
            >
              Hire me
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5">
        <Reveal className="relative overflow-hidden rounded-lg matte-panel">
          <div className="grid items-center gap-8 p-8 md:grid-cols-2 md:p-12">
            <div>
              <h2 className="text-3xl md:text-4xl">Behind the lens & the keyboard</h2>
              <p className="mt-4 text-muted-foreground">
                Whether it's a session in the DAW, a website shipping to production or a
                private security job, the process is the same: watch closely, work quietly,
                deliver clean.
              </p>
              <a
                href={wa("Hello LaCzek, I would like to work with you.")}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm uppercase tracking-widest text-primary hover:underline"
              >
                <BrandIcon name="whatsapp" className="h-4 w-4" />
                Message me on WhatsApp
              </a>
            </div>
            <img
              src={IMAGES.filmmaker}
              alt="LaCzek holding a camera"
              className="mx-auto w-full max-w-sm drop-shadow-2xl"
              loading="lazy"
            />
          </div>
        </Reveal>
      </section>

      <section className="mx-auto mt-24 max-w-6xl px-5">
        <h2 className="text-3xl md:text-4xl">What I do</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {hobbies.map((h, i) => (
            <Reveal key={h.slug} delay={i * 80}>
              <article className="flex h-full flex-col rounded-lg matte-panel p-6">
                <img
                  src={h.image}
                  alt={`${h.title} icon`}
                  className="h-14 w-14 rounded-md object-cover"
                  loading="lazy"
                />
                <h3 className="mt-5 text-2xl">{h.title}</h3>
                <p className="mt-3 flex-1 text-sm text-muted-foreground">{h.blurb}</p>
                <a
                  href={h.cta.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 text-sm uppercase tracking-widest text-primary hover:underline"
                >
                  {h.cta.label} →
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-6xl px-5">
        <Reveal>
          <div className="rounded-lg matte-panel p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl">Find me</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              WhatsApp is free and always open — tap and say hello.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 rounded-md border border-border px-4 py-4 transition-colors hover:border-primary"
                >
                  <BrandIcon name={s.icon} className="h-6 w-6 text-primary" />
                  <span>
                    <span className="block text-xs uppercase tracking-widest text-muted-foreground">
                      {s.name}
                    </span>
                    <span className="block text-sm">{s.handle}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto mt-24 max-w-6xl px-5">
        <Reveal className="flex flex-col items-center text-center">
          <img
            src={IMAGES.hatOutline}
            alt=""
            aria-hidden="true"
            className="w-48 opacity-15 invert"
            loading="lazy"
          />
          <p className="mt-6 max-w-md text-sm text-muted-foreground">
            {profile.name} — born {profile.born}, {profile.age} years old.{" "}
            {profile.nationality}.
          </p>
          <Link
            to="/about"
            className="mt-4 text-sm uppercase tracking-widest text-primary hover:underline"
          >
            Read my full story →
          </Link>
        </Reveal>
      </section>
    </SiteLayout>
  );
}
