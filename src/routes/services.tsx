import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Code2, Smartphone, Palette, ShieldCheck, Wrench, Server, Braces, CheckCircle2 } from "lucide-react";
import * as si from "simple-icons";
import type { SimpleIcon } from "simple-icons";
import { SiteLayout } from "@/components/site-layout";
import { Reveal } from "@/components/reveal";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services & Solutions | LaCzek" },
      { name: "description", content: "Custom web development, application engineering, UI/UX, authorized cybersecurity testing, deployment and maintenance by LaCzek." },
      { property: "og:title", content: "Services & Solutions | LaCzek" },
      { property: "og:description", content: "Build something useful with LaCzek. Explore services, starting prices and request a project quote." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://laczek.dpdns.org/services" }],
  }),
  component: ServicesPage,
});

const whatsappNumber = "256704232796";
const emailAddress = "hello@laczek.dpdns.org";
const money = (amount: number) => "UGX " + amount.toLocaleString("en-UG");
const quoteHref = (service: string, price: string) =>
  "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(
    "Hello LaCzek, I'd like to discuss a project.\nService: " + service + "\nStarting price shown: " + price + "\n\nProject details:\n"
  );
const emailHref = "mailto:" + emailAddress + "?subject=" + encodeURIComponent("Project inquiry — LaCzek");

const services = [
  { icon: Code2, category: "Web engineering", title: "Custom website development", price: 800000, text: "Responsive, polished websites built around your brand, goals and audience.", includes: ["Responsive frontend", "Core pages and navigation", "Contact / conversion flows", "Basic technical SEO"] },
  { icon: Braces, category: "Software engineering", title: "Full-stack web applications", price: 2500000, text: "Custom web products with a frontend, backend, data model and real workflows.", includes: ["Frontend and backend", "Database and API integration", "Authentication where required", "Testing and handover"] },
  { icon: Smartphone, category: "Mobile", title: "Android application development", price: 1500000, text: "Mobile-first experiences and Android apps scoped to the features you actually need.", includes: ["Feature and screen planning", "Responsive interaction design", "Build and device testing", "Release guidance"] },
  { icon: Palette, category: "Product design", title: "UI/UX and product design", price: 400000, text: "Clear user journeys, interface systems and high-fidelity screens before development.", includes: ["User flow mapping", "Wireframes and visual direction", "Responsive screen design", "Developer-ready handoff"] },
  { icon: ShieldCheck, category: "Cybersecurity", title: "Website security assessment", price: 400000, text: "A scoped review to identify common security weaknesses and prioritize fixes.", includes: ["Defined assessment scope", "Common vulnerability checks", "Findings and risk summary", "Practical remediation guidance"] },
  { icon: ShieldCheck, category: "Authorized security testing", title: "Penetration testing", price: 800000, text: "Permission-based testing of agreed assets, with boundaries and reporting set in advance.", includes: ["Written authorization and scope", "Controlled testing plan", "Evidence-based findings", "Remediation report"] },
  { icon: Braces, category: "Integration", title: "API development and integration", price: 500000, text: "Connect systems and services or build API functionality for a defined workflow.", includes: ["Integration planning", "Request / response handling", "Error and edge-case handling", "Integration testing"] },
  { icon: Wrench, category: "Support", title: "Debugging and bug fixing", price: 100000, text: "Investigate a specific issue, explain the cause where possible and implement an agreed fix.", includes: ["Issue reproduction", "Root-cause investigation", "Scoped fix", "Verification after changes"] },
  { icon: Server, category: "Delivery & support", title: "Deployment and infrastructure", price: 250000, text: "Configure deployment, domains, environment settings and a practical release handover.", includes: ["Deployment configuration", "Domain / DNS setup", "Environment configuration", "Launch checks"] },
];

type Brand = { name: string; icon: SimpleIcon };

const serviceBrands: Record<string, Brand[]> = {
  "Custom website development": [
    { name: "HTML5", icon: si.siHtml5 }, { name: "CSS", icon: si.siCss },
    { name: "JavaScript", icon: si.siJavascript }, { name: "React", icon: si.siReact },
    { name: "Next.js", icon: si.siNextdotjs },
  ],
  "Full-stack web applications": [
    { name: "TypeScript", icon: si.siTypescript }, { name: "Node.js", icon: si.siNodedotjs },
    { name: "PostgreSQL", icon: si.siPostgresql }, { name: "MongoDB", icon: si.siMongodb },
    { name: "GitHub", icon: si.siGithub },
  ],
  "Android application development": [
    { name: "Android", icon: si.siAndroid }, { name: "Android Studio", icon: si.siAndroidstudio },
    { name: "Kotlin", icon: si.siKotlin }, { name: "Figma", icon: si.siFigma },
  ],
  "UI/UX and product design": [
    { name: "Figma", icon: si.siFigma },
    { name: "Penpot", icon: si.siPenpot },
  ],
  "Website security assessment": [
    { name: "OWASP", icon: si.siOwasp }, { name: "Burp Suite", icon: si.siBurpsuite },
    { name: "Kali Linux", icon: si.siKalilinux }, { name: "Cloudflare", icon: si.siCloudflare },
  ],
  "Penetration testing": [
    { name: "Burp Suite", icon: si.siBurpsuite }, { name: "OWASP", icon: si.siOwasp },
    { name: "Kali Linux", icon: si.siKalilinux }, { name: "HackerOne", icon: si.siHackerone },
  ],
  "API development and integration": [
    { name: "Postman", icon: si.siPostman }, { name: "OpenAPI", icon: si.siOpenapiinitiative },
    { name: "Node.js", icon: si.siNodedotjs },
  ],
  "Debugging and bug fixing": [
    { name: "GitHub", icon: si.siGithub }, { name: "Sentry", icon: si.siSentry },
    { name: "JavaScript", icon: si.siJavascript },
  ],
  "Deployment and infrastructure": [
    { name: "Cloudflare", icon: si.siCloudflare }, { name: "GitHub Actions", icon: si.siGithubactions },
    { name: "Linux", icon: si.siLinux }, { name: "Let's Encrypt", icon: si.siLetsencrypt },
  ],
};

function ServicesPage() {
  return (
    <SiteLayout>
      <section className="aura-hero relative overflow-hidden px-5 py-14 md:px-10 md:py-20">
        <div className="eyebrow">Independent development · Uganda / Remote</div>
        <h1 className="editorial-title mt-5 max-w-5xl text-[16vw] leading-[0.84] md:text-[8rem]">
          Services <span className="text-aura">&</span><br />Solutions<span className="text-primary">.</span>
        </h1>
        <div className="mt-8 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <p className="max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
            I build digital products, websites and applications, and help improve the security and reliability of existing systems. Every engagement starts with a clear scope, realistic timeline and agreed quote.
          </p>
          <a href={quoteHref("General project inquiry", "Scope-based quote")} target="_blank" rel="noreferrer" className="inline-flex w-fit items-center gap-3 rounded-full bg-primary px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] text-primary-foreground transition-transform hover:-translate-y-0.5">
            Request a quote <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
        <div className="mt-10 flex flex-wrap gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          {["Web development", "Applications", "Cybersecurity", "Deployment", "Maintenance"].map((label) => <span key={label} className="rounded-full border border-border bg-background/50 px-3 py-2">{label}</span>)}
        </div>
      </section>

      <section className="px-5 py-12 md:px-8 md:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="eyebrow">Transparent starting prices</p><h2 className="mt-3 text-4xl md:text-5xl">What I can build<span className="text-primary"> ↘</span></h2></div>
          <p className="max-w-sm text-sm leading-6 text-muted-foreground">Prices are in Ugandan shillings (UGX). Final pricing depends on scope, complexity, third-party costs and delivery requirements.</p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            const price = money(service.price);
            return (
              <Reveal key={service.title} delay={index * 45}>
                <article className="glass-card flex h-full flex-col rounded-2xl p-5 md:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary"><Icon className="h-5 w-5" /></span>
                    <span className="eyebrow text-right">{service.category}</span>
                  </div>
                  <h3 className="mt-6 text-2xl leading-tight">{service.title}</h3>
                  <div className="mt-4 flex flex-wrap gap-2" aria-label={service.title + " technologies"}>
                    {(serviceBrands[service.title] ?? []).filter((brand) => brand?.icon?.hex && brand?.icon?.path).map((brand) => {
                      const n = parseInt(brand.icon.hex, 16);
                      const dark = (((n >> 16) & 255) * 0.299 + ((n >> 8) & 255) * 0.587 + (n & 255) * 0.114) < 60;
                      return (
                        <span key={brand.name} title={brand.name} className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-1.5 text-sm">
                          <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill={dark ? "currentColor" : "#" + brand.icon.hex} aria-hidden="true">
                            <path d={brand.icon.path} />
                          </svg>
                          <span>{brand.name}</span>
                        </span>
                      );
                    })}
                  </div>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{service.text}</p>
                  <div className="mt-6 border-t border-border/70 pt-5">
                    <p className="eyebrow">Starting from</p>
                    <p className="mt-2 font-display text-3xl text-primary">{price}<span className="ml-2 font-sans text-xs font-medium text-muted-foreground">UGX</span></p>
                  </div>
                  <ul className="mt-5 space-y-2 text-sm text-foreground/75">
                    {service.includes.map((item) => <li key={item} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{item}</li>)}
                  </ul>
                  <a href={quoteHref(service.title, price)} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center justify-between rounded-full border border-border px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] transition-colors hover:border-primary hover:text-primary">
                    Discuss this service <ArrowUpRight className="h-4 w-4" />
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="px-5 pb-12 md:px-8 md:pb-16">
        <div className="aura-plate rounded-2xl p-6 md:p-9">
          <p className="eyebrow">Ongoing support</p>
          <div className="mt-3 grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h2 className="text-3xl md:text-4xl">Maintenance & care</h2>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground">Keep a site maintained after launch with agreed updates, backups, dependency and security patches, monitoring and minor fixes. Hosting, premium services and major new features are quoted separately unless your agreement says otherwise.</p>
            </div>
            <div className="md:text-right"><p className="eyebrow">Starting from</p><p className="mt-2 font-display text-4xl text-primary">{money(250000)}<span className="ml-2 font-sans text-xs text-muted-foreground">/ month</span></p><a href={quoteHref("Website maintenance", money(250000) + " per month")} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-primary-foreground">Discuss maintenance <ArrowUpRight className="h-4 w-4" /></a></div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-16 md:px-8 md:pb-20">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-border/70 p-6 md:p-8">
            <p className="eyebrow">How projects work</p>
            <h2 className="mt-3 text-3xl">Clear from day one.</h2>
            <ol className="mt-6 space-y-4 text-sm text-muted-foreground">
              {["Share your idea, requirements and budget.", "I review the scope and send a quote and timeline.", "We agree on deliverables, payment milestones and access.", "I build, test and share progress before handover.", "Optional maintenance follows a separate agreed plan."].map((step, i) => <li key={step} className="flex gap-3"><span className="font-display text-xl text-primary">0{i + 1}</span><span className="pt-1">{step}</span></li>)}
            </ol>
          </div>
          <div className="rounded-2xl border border-border/70 p-6 md:p-8">
            <p className="eyebrow">Important details</p>
            <h2 className="mt-3 text-3xl">No surprise invoices.</h2>
            <ul className="mt-6 space-y-3 text-sm leading-6 text-muted-foreground">
              <li>• Listed prices are starting estimates, not automatic fixed quotes.</li>
              <li>• Hosting, domain renewals, paid APIs, licenses and other third-party fees are itemized separately.</li>
              <li>• Security testing is only performed on systems you own or are explicitly authorized to test.</li>
              <li>• New features, urgent deadlines and work outside the agreed scope may change the quote.</li>
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={quoteHref("General project inquiry", "Scope-based quote")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-primary-foreground">WhatsApp <ArrowUpRight className="h-4 w-4" /></a>
              <a href={emailHref} className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] hover:border-primary hover:text-primary">Email LaCzek <ArrowUpRight className="h-4 w-4" /></a>
            </div>
            <p className="mt-4 break-all text-xs text-muted-foreground">{emailAddress}</p>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
