import * as si from "simple-icons";
import type { SimpleIcon } from "simple-icons";
import { Reveal } from "./reveal";

type Item = { name: string; icon: SimpleIcon };

const groups: { title: string; items: Item[] }[] = [
  {
    title: "Frontend Development",
    items: [
      { name: "HTML5", icon: si.siHtml5 },
      { name: "CSS3", icon: si.siCss },
      { name: "JavaScript", icon: si.siJavascript },
      { name: "TypeScript", icon: si.siTypescript },
      { name: "React", icon: si.siReact },
      { name: "Next.js", icon: si.siNextdotjs },
      { name: "Tailwind CSS", icon: si.siTailwindcss },
      { name: "Responsive Web Design", icon: si.siCss },
      { name: "UI/UX Implementation", icon: si.siFigma },
    ],
  },
  {
    title: "Backend Development",
    items: [
      { name: "Node.js", icon: si.siNodedotjs },
      { name: "REST APIs", icon: si.siOpenapiinitiative },
      { name: "Server-Side Development", icon: si.siExpress },
      { name: "API Integration", icon: si.siPostman },
      { name: "Authentication Systems", icon: si.siAuth0 },
      { name: "Backend Debugging", icon: si.siNodedotjs },
    ],
  },
  {
    title: "Databases & Data Management",
    items: [
      { name: "PostgreSQL", icon: si.siPostgresql },
      { name: "MongoDB", icon: si.siMongodb },
      { name: "Supabase", icon: si.siSupabase },
      { name: "Firebase", icon: si.siFirebase },
    ],
  },
  {
    title: "DevOps & CI/CD",
    items: [
      { name: "Git", icon: si.siGit },
      { name: "GitHub", icon: si.siGithub },
      { name: "GitHub Actions", icon: si.siGithubactions },
      { name: "CI/CD Pipelines", icon: si.siGithubactions },
      { name: "Automated Builds", icon: si.siGithubactions },
      { name: "Automated APK Releases", icon: si.siAndroid },
      { name: "Deployment Workflows", icon: si.siCloudflare },
    ],
  },
  {
    title: "Mobile App Development",
    items: [
      { name: "Android Application Development", icon: si.siAndroid },
      { name: "APK Build and Release Workflows", icon: si.siAndroidstudio },
      { name: "React Native", icon: si.siReact },
      { name: "Mobile UI Development", icon: si.siFigma },
    ],
  },
  {
    title: "Cybersecurity",
    items: [
      { name: "Web Application Security", icon: si.siOwasp },
      { name: "API Security", icon: si.siSwagger },
      { name: "Authentication and Authorization", icon: si.siJsonwebtokens },
      { name: "Security Testing", icon: si.siBurpsuite },
    ],
  },
  {
    title: "Cloud & Infrastructure",
    items: [
      { name: "Website Deployment", icon: si.siCloudflare },
      { name: "Hosting and Domain Configuration", icon: si.siLetsencrypt },
      { name: "Environment Configuration", icon: si.siDotenv },
      { name: "Server and API Configuration", icon: si.siNginx },
    ],
  },
  {
    title: "Development Tools",
    items: [
      { name: "GitHub", icon: si.siGithub },
      { name: "AI-Assisted Development", icon: si.siGithubcopilot },
      { name: "Automated Testing Workflows", icon: si.siVitest },
      { name: "Debugging and Troubleshooting", icon: si.siPostman },
    ],
  },
];

// Very dark brand colours vanish on matte black, so fall back to the text colour.
const isDark = (hex: string) => {
  const n = parseInt(hex, 16);
  return ((n >> 16) & 255) * 0.299 + ((n >> 8) & 255) * 0.587 + (n & 255) * 0.114 < 60;
};

export function TechStack() {
  return (
    <section className="px-5 py-16 md:px-8">
      <p className="eyebrow">Stacks</p>
      <h2 className="mt-3 text-4xl md:text-5xl">My Tech Stack</h2>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {groups.map((g, i) => (
          <Reveal key={g.title} delay={(i % 2) * 80}>
            <div className="h-full rounded-2xl border border-border/60 bg-card/70 p-6">
              <h3 className="text-xl">{g.title}</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <li
                    key={it.name}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-1.5 text-sm"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4 shrink-0"
                      fill={isDark(it.icon.hex) ? "currentColor" : `#${it.icon.hex}`}
                      aria-hidden="true"
                    >
                      <path d={it.icon.path} />
                    </svg>
                    {it.name}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
