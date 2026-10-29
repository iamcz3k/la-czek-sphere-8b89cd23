import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-layout";
import { Reveal } from "@/components/reveal";
import { TechStack } from "@/components/tech-stack";
import { IMAGES, profile } from "@/lib/site-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Titus LaCzek — LACZEK" },
      {
        name: "description",
        content: `Titus LaCzek is ${profile.age} years old. Born 30 October 2007 in Uganda to a South African father and a Ugandan mother, one of 8 children, psychologist and atheist, and the mind behind LACZEK.`,
      },
      { property: "og:title", content: "About Titus LaCzek — LACZEK" },
      {
        property: "og:description",
        content: "Background, heritage and family of Titus LaCzek (LACZEK).",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://laczek.dpdns.org/about" },
    ],
    links: [{ rel: "canonical", href: "https://laczek.dpdns.org/about" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          "@id": "https://laczek.dpdns.org/about#profilepage",
          name: "About Titus LaCzek",
          url: "https://laczek.dpdns.org/about",
          isPartOf: { "@id": "https://laczek.dpdns.org/#website" },
          about: { "@id": "https://laczek.dpdns.org/#person" },
          mainEntity: { "@id": "https://laczek.dpdns.org/#person" },
          primaryImageOfPage: "https://laczek.dpdns.org/images/hero-portrait.png",
        }),
      },
    ],
  }),
  component: About,
});

const facts = [
  { label: "Full name", value: profile.name },
  { label: "Date of birth", value: profile.born },
  { label: "Age", value: `${profile.age} years old` },
  { label: "Nationality", value: "South African & Ugandan" },
  { label: "Born in", value: "Uganda" },
  { label: "Father", value: profile.father },
  { label: "Mother", value: profile.mother },
  { label: "Siblings", value: `${profile.siblings} siblings` },
  { label: "Beliefs", value: "Atheist" },
];

function About() {
  return (
    <SiteLayout>
      <section className="px-5 py-16 md:px-8">
        <p className="font-display text-lg font-bold text-primary">About</p>
        <h1 className="mt-3 text-5xl md:text-6xl">Titus LaCzek</h1>
        <p className="mt-6 max-w-2xl text-muted-foreground">
          Known online as LACZEK. I’m {profile.age} years old. I was born on 30 October
          2007 in Uganda to a South African father and a Ugandan mother, which makes me
          both South African and Ugandan. I grew up in a big house — I have {profile.siblings}
          siblings — and that taught me two things early: how to read people, and how to work
          when it's loud.
        </p>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Today I split my time between the studio, the code editor and security work.
          Music production and software development pay the bills, psychology is my other
          craft, and the quieter work stays quiet. I'm an atheist — I trust evidence,
          people and patterns.
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <div className="rounded-2xl bg-card p-8">
              <h2 className="text-2xl">Personal details</h2>
              <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt className="text-xs uppercase tracking-widest text-muted-foreground">
                      {f.label}
                    </dt>
                    <dd className="mt-1">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="flex h-full flex-col items-center justify-center rounded-2xl bg-card p-8 text-center">
              <img
                src={IMAGES.portrait}
                alt="Titus LaCzek holding a camera"
                className="w-56"
                loading="lazy"
              />
              <p className="mt-6 text-sm text-muted-foreground">
                Eyes open. Mouth shut. Suit on.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
      <TechStack />
    </SiteLayout>
  );
}