import { BrandIcon } from "./brand-icons";
import { Reveal } from "./reveal";
import { hackTargets } from "@/lib/site-data";

export function HackBooking() {
  return (
    <section id="book-hack" className="px-5 py-14 md:px-8 md:py-20">
      <Reveal>
        <p className="eyebrow">Security desk</p>
        <h2 className="mt-3 text-4xl md:text-5xl">Book a hacking job</h2>
        <p className="mt-4 max-w-xl text-sm text-muted-foreground">
          Pick the app you need work on. Tapping it opens my WhatsApp with the request
          already written — I reply from there.
        </p>
      </Reveal>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {hackTargets.map((t, i) => (
          <Reveal key={t.name} delay={i * 50}>
            <a
              href={t.href}
              target="_blank"
              rel="noreferrer"
              className="mag-tile group flex h-full flex-col items-center gap-3 rounded-2xl px-3 py-6 text-center"
            >
              <span className="grid h-12 w-12 place-items-center rounded-full border border-white/10 bg-background/60 text-foreground transition-colors group-hover:text-primary">
                <BrandIcon name={t.icon} className="h-6 w-6" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.14em]">
                {t.name}
              </span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                Book on WhatsApp
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
