import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDownToLine,
  ArrowUpRight,
  CalendarDays,
  Check,
  CircleHelp,
  Github,
  MonitorPlay,
  Package,
  RotateCcw,
  Search,
  ShieldCheck,
  Smartphone,
  Volume2,
} from "lucide-react";
import { useEffect, useState } from "react";
import { SiteLayout } from "@/components/site-layout";
import { Reveal } from "@/components/reveal";

const APK_URL =
  "https://github.com/iamcz3k/zekify/releases/download/v2.0.1/Zekify-v2.0.1.apk";
const RELEASE_URL = "https://github.com/iamcz3k/zekify/releases/tag/v2.0.1";
const SOURCE_URL = "https://github.com/iamcz3k/zekify";

export const Route = createFileRoute("/zekify")({
  head: () => ({
    meta: [
      { title: "Zekify — Live Football on Android | LACZEK" },
      {
        name: "description",
        content:
          "Download Zekify for Android. Follow live and upcoming football matches, explore available match sources and watch in a full-screen player.",
      },
      { property: "og:title", content: "Zekify — Football, without the clutter" },
      {
        property: "og:description",
        content: "The Android football app by Titus LaCzek. Get the latest APK and explore Zekify's features.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://laczek.dpdns.org/zekify" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://laczek.dpdns.org/zekify" }],
  }),
  component: ZekifyPage,
});

const features = [
  {
    icon: CalendarDays,
    title: "Live & upcoming matches",
    text: "Switch between live action and upcoming fixtures from one football-focused home screen.",
  },
  {
    icon: Search,
    title: "Find the match",
    text: "Search teams, matches and leagues, then narrow the list using the competition filters.",
  },
  {
    icon: MonitorPlay,
    title: "Choose a source",
    text: "Open a match and choose from the streaming sources made available for that fixture.",
  },
  {
    icon: Smartphone,
    title: "Made for Android",
    text: "A native Android interface with a dedicated landscape player for watching in full screen.",
  },
  {
    icon: Volume2,
    title: "Player controls",
    text: "Use the player controls for fit, refresh and volume while watching a stream.",
  },
  {
    icon: RotateCcw,
    title: "Connection recovery",
    text: "The app includes network-aware loading and retry handling when a connection drops.",
  },
];

function ZekifyPage() {
  const [isAndroid, setIsAndroid] = useState(false);

  useEffect(() => {
    setIsAndroid(/Android/i.test(navigator.userAgent));
  }, []);

  return (
    <SiteLayout>
      <main className="overflow-hidden">
        <section className="aura-hero relative px-5 pb-16 pt-12 md:px-10 md:pb-24 md:pt-20">
          <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-[#ff8a3d]/10 blur-[100px]" />
          <div className="relative mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-[1.1fr_0.9fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#ff8a3d]/30 bg-[#ff8a3d]/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#ff8a3d]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff8a3d]" />
                Android football app
              </div>
              <h1 className="editorial-title mt-7 text-[21vw] leading-[0.78] md:text-[8.5rem]">
                <span className="block">Football.</span>
                <span className="block text-aura">Your way.</span>
              </h1>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-foreground/70 md:text-lg">
                Meet Zekify. Keep up with live and upcoming matches, find available
                streams and watch in a full-screen Android player.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={APK_URL}
                  className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#ff8a3d] px-7 py-4 text-sm font-extrabold uppercase tracking-[0.14em] text-black transition-transform hover:-translate-y-0.5 hover:bg-[#ff9a59]"
                >
                  <ArrowDownToLine className="h-5 w-5" />
                  {isAndroid ? "Download for Android" : "Download APK"}
                </a>
                <a
                  href={RELEASE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-4 text-sm font-bold uppercase tracking-[0.12em] transition-colors hover:border-[#ff8a3d] hover:text-[#ff8a3d]"
                >
                  Release details <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
              <p className="mt-4 max-w-lg text-xs leading-relaxed text-muted-foreground">
                {isAndroid
                  ? "You're on Android. The APK will download to your device."
                  : "Zekify is an Android app. You can download the APK here and transfer it to your phone."}
              </p>
              <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-[#ff8a3d]" /> Free APK download</span>
                <span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-[#ff8a3d]" /> No account required</span>
                <span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-[#ff8a3d]" /> Android</span>
              </div>
            </div>

            <div className="relative mx-auto flex w-full max-w-[390px] items-center justify-center">
              <div className="absolute inset-8 rounded-full bg-[#ff8a3d]/15 blur-[70px]" />
              <div className="relative w-full rounded-[2.5rem] border border-white/10 bg-[#101010] p-6 shadow-[0_35px_100px_rgba(0,0,0,0.65)]">
                <div className="absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#ff8a3d]/70 to-transparent" />
                <img
                  src="/images/zekify-logo.svg"
                  alt="Zekify football logo"
                  className="mx-auto aspect-square w-44 rounded-[2rem] shadow-[0_18px_55px_rgba(255,138,61,0.12)] md:w-52"
                />
                <div className="mt-6 text-center">
                  <p className="font-display text-5xl tracking-[0.12em]">ZEKIFY</p>
                  <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#ff8a3d]">
                    Football. Without limits.
                  </p>
                </div>
                <div className="mt-7 grid grid-cols-3 gap-2">
                  {[
                    ["LIVE", "Matches"],
                    ["SOURCES", "Choose"],
                    ["FULL", "Screen"],
                  ].map(([value, label]) => (
                    <div key={value} className="rounded-xl border border-white/10 bg-white/[0.035] px-2 py-3 text-center">
                      <p className="text-xs font-extrabold text-[#ff8a3d]">{value}</p>
                      <p className="mt-1 text-[9px] uppercase tracking-[0.12em] text-muted-foreground">{label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  <span>Developed by Titus LaCzek</span>
                  <span>v2.0.1</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-5 py-16 md:px-8 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="eyebrow">Inside the app</p>
              <h2 className="mt-3 text-5xl md:text-7xl">Built for matchday</h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Football essentials in one focused Android experience.
            </p>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Reveal key={feature.title} delay={index * 55}>
                  <article className="mag-tile h-full rounded-2xl p-6">
                    <div className="grid h-12 w-12 place-items-center rounded-xl border border-[#ff8a3d]/25 bg-[#ff8a3d]/10 text-[#ff8a3d]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-6 text-3xl">{feature.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{feature.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-5 pb-16 md:px-8 md:pb-20">
          <div className="aura-plate rounded-2xl p-6 md:p-9">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="eyebrow">App preview</p>
                <h2 className="mt-3 text-4xl md:text-6xl">Real screens. No mockups.</h2>
              </div>
              <span className="rounded-full border border-[#ff8a3d]/30 bg-[#ff8a3d]/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#ff8a3d]">
                Screenshots in preparation
              </span>
            </div>
            <div className="mt-7 grid gap-4 rounded-xl border border-dashed border-white/15 bg-black/20 p-6 text-center md:p-10">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-white/[0.05] text-[#ff8a3d]">
                <Smartphone className="h-7 w-7" />
              </div>
              <p className="text-lg font-semibold">Genuine Zekify screenshots are being prepared</p>
              <p className="mx-auto max-w-xl text-sm leading-relaxed text-muted-foreground">
                This gallery will use captures from the actual Android app. The repository
                contains the real app logo and APK, but no existing app screenshots, so
                we won't fill this section with invented previews.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-5 pb-16 md:px-8 md:pb-20">
          <div className="grid gap-5 md:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-2xl border border-white/10 bg-[#111] p-6 md:p-8">
              <p className="eyebrow">Latest build</p>
              <h2 className="mt-3 text-5xl md:text-6xl">Zekify 2.0.1</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                The current public Android release, built from the native-android-v2
                branch and published through GitHub Releases.
              </p>
              <div className="mt-7 divide-y divide-white/10">
                {[
                  ["Version", "2.0.1"],
                  ["Package ID", "com.v3x.zekify"],
                  ["APK size", "8.9 MB"],
                  ["Platform", "Android"],
                  ["Developer", "Titus LaCzek"],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between gap-4 py-3 text-sm">
                    <span className="text-muted-foreground">{label}</span>
                    <span className="text-right font-semibold">{value}</span>
                  </div>
                ))}
              </div>
              <a href={APK_URL} className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#ff8a3d] px-6 py-4 text-sm font-extrabold uppercase tracking-[0.14em] text-black transition-opacity hover:opacity-90">
                <ArrowDownToLine className="h-4 w-4" /> Download APK
              </a>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111] p-6 md:p-8">
              <p className="eyebrow">Installation</p>
              <h2 className="mt-3 text-5xl md:text-6xl">Up and running</h2>
              <ol className="mt-7 space-y-5">
                {[
                  ["01", "Download", "Tap the APK button on your Android device."],
                  ["02", "Allow install", "If prompted, allow your browser or file manager to install apps."],
                  ["03", "Install", "Open the downloaded Zekify APK and complete installation."],
                  ["04", "Open Zekify", "Launch the app and browse the available matches."],
                ].map(([number, title, text]) => (
                  <li key={number} className="flex gap-4">
                    <span className="font-display text-3xl text-[#ff8a3d]">{number}</span>
                    <div>
                      <p className="font-bold">{title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-8 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <ShieldCheck className="h-4 w-4 text-[#ff8a3d]" /> Android installation note
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  Android may ask you to permit installs from the app used to open the APK.
                  Only install APKs from sources you trust.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-5 pb-20 md:px-8">
          <div className="flex flex-col gap-5 rounded-2xl border border-[#ff8a3d]/20 bg-[#ff8a3d]/[0.06] p-6 md:flex-row md:items-center md:justify-between md:p-8">
            <div>
              <p className="eyebrow">Open the project</p>
              <h2 className="mt-3 text-4xl md:text-5xl">Made by LaCzek.</h2>
              <p className="mt-3 text-sm text-muted-foreground">Source code, release history and app updates.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={SOURCE_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] hover:border-[#ff8a3d] hover:text-[#ff8a3d]">
                <Github className="h-4 w-4" /> Source code <ArrowUpRight className="h-3 w-3" />
              </a>
              <a href={RELEASE_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-black hover:bg-[#ff8a3d]">
                <Package className="h-4 w-4" /> Releases <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
          <p className="mt-5 text-center text-[11px] text-muted-foreground">
            Zekify is an independent Android app by Titus LaCzek.
          </p>
        </section>
      </main>
    </SiteLayout>
  );
}
