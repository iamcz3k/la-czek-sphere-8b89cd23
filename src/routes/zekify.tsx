import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDownToLine,
  CalendarDays,
  Check,
  Search,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { useEffect, useState } from "react";
import { SiteLayout } from "@/components/site-layout";
import { Reveal } from "@/components/reveal";

const RELEASE_API = "https://api.github.com/repos/iamcz3k/zekify/releases/latest";
const FALLBACK_APK_URL =
  "https://github.com/iamcz3k/zekify/releases/latest";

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
    text: "Keep up with live action and upcoming fixtures from one football-focused home screen.",
  },
  {
    icon: Search,
    title: "Find matches",
    text: "Search for teams, matches and competitions.",
  },
  {
    icon: Smartphone,
    title: "Made for Android",
    text: "A dedicated Android app with a full-screen landscape player.",
  },
  {
    icon: Check,
    title: "Completely ad-free",
    text: "Use Zekify without advertising interruptions.",
  },
];

function ZekifyPage() {
  const [isAndroid, setIsAndroid] = useState(false);
  const [apkUrl, setApkUrl] = useState(FALLBACK_APK_URL);
  const [latestVersion, setLatestVersion] = useState("Latest");
  const [releaseDate, setReleaseDate] = useState<string | null>(null);
  const [releaseAge, setReleaseAge] = useState<string | null>(null);

  useEffect(() => {
    setIsAndroid(/Android/i.test(navigator.userAgent));

    const controller = new AbortController();
    fetch(RELEASE_API, {
      headers: { Accept: "application/vnd.github+json" },
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error("GitHub release lookup failed");
        return response.json();
      })
      .then((release: {
        tag_name?: string;
        published_at?: string;
        html_url?: string;
        assets?: Array<{ name?: string; browser_download_url?: string }>;
      }) => {
        const apk = release.assets?.find((asset) =>
          asset.name?.toLowerCase().endsWith(".apk"),
        );
        if (!apk?.browser_download_url) return;
        setApkUrl(apk.browser_download_url);
        setLatestVersion(release.tag_name?.replace(/^v/i, "") || "Latest");
        if (release.published_at) {
          const published = new Date(release.published_at);
          setReleaseDate(
            published.toLocaleDateString(undefined, {
              year: "numeric",
              month: "long",
              day: "numeric",
            }),
          );
          const updateAge = () => {
            const seconds = Math.max(
              0,
              Math.floor((Date.now() - published.getTime()) / 1000),
            );
            const minutes = Math.floor(seconds / 60);
            const hours = Math.floor(minutes / 60);
            const days = Math.floor(hours / 24);
            const ago =
              days > 0
                ? `${days} ${days === 1 ? "day" : "days"}`
                : hours > 0
                  ? `${hours} ${hours === 1 ? "hour" : "hours"}`
                  : minutes > 0
                    ? `${minutes} ${minutes === 1 ? "minute" : "minutes"}`
                    : "just now";
            setReleaseAge(ago === "just now" ? ago : `${ago} ago`);
          };
          updateAge();
        }
      })
      .catch(() => {
        // Keep the GitHub Releases page as a safe fallback if API lookup fails.
      });

    return () => controller.abort();
  }, []);

  return (
    <SiteLayout>
      <div className="overflow-hidden">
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
              <div className="mt-8 flex flex-col items-start gap-2">
                <a
                  href={apkUrl}
                  className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#ff8a3d] px-7 py-4 text-sm font-extrabold uppercase tracking-[0.14em] text-black transition-transform hover:-translate-y-0.5 hover:bg-[#ff9a59]"
                >
                  <ArrowDownToLine className="h-5 w-5" />
                  {isAndroid ? "Download for Android" : "Download APK"}
                </a>
                <p className="text-[10px] leading-tight text-muted-foreground">
                  {releaseDate ? `Updated ${releaseDate}${releaseAge ? ` · ${releaseAge}` : ""}` : "Checking latest release…"}
                </p>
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

            <div className="mx-auto flex w-full max-w-[260px] items-center justify-center md:justify-end">
              <img
                src="/images/zekify-logo.svg"
                alt="Zekify app logo"
                className="h-44 w-44 rounded-[2rem] shadow-[0_18px_55px_rgba(255,138,61,0.12)] md:h-56 md:w-56"
              />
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
          <div className="grid gap-5 md:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-2xl border border-white/10 bg-[#111] p-6 md:p-8">
              <p className="eyebrow">Latest build</p>
              <h2 className="mt-3 text-5xl md:text-6xl">Zekify {latestVersion}</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Latest public Android release, automatically detected from GitHub
                Releases. This page updates itself when a new APK is published.
              </p>
              <div className="mt-7 divide-y divide-white/10">
                {[
                  ["Version", latestVersion],
                  ["Package ID", "com.v3x.zekify"],
                  ["Download", "Latest APK"],
                  ["Platform", "Android"],
                  ["Developer", "Titus LaCzek"],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between gap-4 py-3 text-sm">
                    <span className="text-muted-foreground">{label}</span>
                    <span className="text-right font-semibold">{value}</span>
                  </div>
                ))}
              </div>
              <a href={apkUrl} className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#ff8a3d] px-6 py-4 text-sm font-extrabold uppercase tracking-[0.14em] text-black transition-opacity hover:opacity-90">
                <ArrowDownToLine className="h-4 w-4" /> Download APK
              </a>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111] p-6 md:p-8">
              <p className="eyebrow">Installation</p>
              <h2 className="mt-3 text-5xl md:text-6xl">Up and running</h2>
              <ol className="mt-7 space-y-5">
                {[
                  ["01", "Download", "Tap the APK button on your Android device."],
                  ["02", "Check the download", "Make sure the APK came from the official Zekify GitHub release."],
                  ["03", "Install", "Open the APK and follow Android's installation prompts. Keep Google Play Protect enabled."],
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
              <p className="mt-7 text-xs leading-relaxed text-muted-foreground">
                Android may scan apps installed outside the Play Store. Keep Play Protect
                enabled. If it raises a warning, verify the APK and its source before
                proceeding rather than disabling your device's protection.
              </p>            </div>
          </div>
        </section>

      </div>
    </SiteLayout>
  );
}
