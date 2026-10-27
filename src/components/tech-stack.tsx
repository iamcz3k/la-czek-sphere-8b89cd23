import * as si from "simple-icons";
import type { SimpleIcon } from "simple-icons";
import { Reveal } from "./reveal";

type Item = { name: string; icon: SimpleIcon };

const stackGroups: { title: string; items: Item[] }[] = [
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
      { name: "Web Performance Optimization", icon: si.siPagespeedinsights },
    ],
  },
  {
    title: "Backend Development",
    items: [
      { name: "Node.js", icon: si.siNodedotjs },
      { name: "Express.js", icon: si.siExpress },
      { name: "REST API Development", icon: si.siOpenapiinitiative },
      { name: "API Integration", icon: si.siPostman },
      { name: "Server-Side Programming", icon: si.siNodedotjs },
      { name: "Authentication and Authorization", icon: si.siAuth0 },
      { name: "Session Management", icon: si.siJsonwebtokens },
      { name: "Error Handling", icon: si.siSentry },
    ],
  },
  {
    title: "Databases & Data Management",
    items: [
      { name: "PostgreSQL", icon: si.siPostgresql },
      { name: "MySQL", icon: si.siMysql },
      { name: "MongoDB", icon: si.siMongodb },
      { name: "Database Schema Design", icon: si.siDbeaver },
      { name: "SQL", icon: si.siSqlite },
      { name: "Database Query Optimization", icon: si.siPostgresql },
    ],
  },
  {
    title: "DevOps & Automation",
    items: [
      { name: "Git", icon: si.siGit },
      { name: "GitHub", icon: si.siGithub },
      { name: "GitHub Actions", icon: si.siGithubactions },
      { name: "CI/CD Pipelines", icon: si.siGithubactions },
      { name: "Build Automation", icon: si.siGithubactions },
      { name: "Release Automation", icon: si.siAndroid },
      { name: "Deployment Automation", icon: si.siCloudflare },
      { name: "Environment Configuration", icon: si.siDotenv },
    ],
  },
  {
    title: "Mobile Development",
    items: [
      { name: "Android Application Development", icon: si.siAndroid },
      { name: "APK Build and Release", icon: si.siAndroidstudio },
      { name: "Mobile UI Development", icon: si.siFigma },
      { name: "Application Debugging", icon: si.siAndroidstudio },
      { name: "Android Build Automation", icon: si.siGradle },
    ],
  },
  {
    title: "Infrastructure & Deployment",
    items: [
      { name: "Linux", icon: si.siLinux },
      { name: "Nginx", icon: si.siNginx },
      { name: "DNS Configuration", icon: si.siCloudflare },
      { name: "Domain Management", icon: si.siLetsencrypt },
      { name: "Web Hosting", icon: si.siCloudflare },
      { name: "HTTPS and TLS", icon: si.siLetsencrypt },
      { name: "Server Configuration", icon: si.siNginx },
      { name: "Environment Variables", icon: si.siDotenv },
    ],
  },
  {
    title: "Software Testing",
    items: [
      { name: "Unit Testing", icon: si.siVitest },
      { name: "Integration Testing", icon: si.siVitest },
      { name: "API Testing", icon: si.siPostman },
      { name: "End-to-End Testing", icon: si.siVitest },
      { name: "Debugging", icon: si.siDevexpress },
      { name: "Performance Testing", icon: si.siPagespeedinsights },
    ],
  },
];

const securityGroups: { title: string; items: Item[] }[] = [
  {
    title: "Reconnaissance & OSINT",
    items: [
      { name: "OSINT", icon: si.siOwasp },
      { name: "DNS Reconnaissance", icon: si.siCloudflare },
      { name: "WHOIS Lookup", icon: si.siLetsencrypt },
      { name: "Subdomain Enumeration", icon: si.siCloudflare },
      { name: "Amass", icon: si.siOwasp },
      { name: "Subfinder", icon: si.siHackaday },
      { name: "theHarvester", icon: si.siKalilinux },
    ],
  },
  {
    title: "Web Application Security",
    items: [
      { name: "Burp Suite", icon: si.siBurpsuite },
      { name: "OWASP ZAP", icon: si.siOwasp },
      { name: "OWASP Top 10", icon: si.siOwasp },
      { name: "HTTP Protocol Analysis", icon: si.siWireshark },
      { name: "Cookie and Session Security", icon: si.siJsonwebtokens },
      { name: "Authentication Testing", icon: si.siAuth0 },
      { name: "Access Control Testing", icon: si.siAuth0 },
      { name: "SQL Injection Testing", icon: si.siSqlite },
      { name: "Cross-Site Scripting (XSS) Testing", icon: si.siJavascript },
      { name: "Server-Side Request Forgery (SSRF) Testing", icon: si.siNginx },
    ],
  },
  {
    title: "Network Security",
    items: [
      { name: "Wireshark", icon: si.siWireshark },
      { name: "Nmap", icon: si.siKalilinux },
      { name: "tcpdump", icon: si.siLinux },
      { name: "Netcat", icon: si.siGnubash },
      { name: "Network Traffic Analysis", icon: si.siWireshark },
      { name: "Port Scanning", icon: si.siKalilinux },
      { name: "Service Enumeration", icon: si.siLinux },
      { name: "Firewall Analysis", icon: si.siCloudflare },
    ],
  },
  {
    title: "Security Operating Systems",
    items: [
      { name: "Kali Linux", icon: si.siKalilinux },
      { name: "Parrot Security OS", icon: si.siLinux },
      { name: "Linux Command Line", icon: si.siLinux },
      { name: "Bash Scripting", icon: si.siGnubash },
      { name: "Virtual Machines", icon: si.siVirtualbox },
      { name: "Isolated Security Testing Environments", icon: si.siVirtualbox },
    ],
  },
  {
    title: "Vulnerability Assessment",
    items: [
      { name: "Nuclei", icon: si.siHackaday },
      { name: "Nikto", icon: si.siKalilinux },
      { name: "OpenVAS / Greenbone", icon: si.siOwasp },
      { name: "Nessus", icon: si.siHackaday },
      { name: "Vulnerability Scanning", icon: si.siOwasp },
      { name: "Security Misconfiguration Assessment", icon: si.siNginx },
      { name: "CVE Research", icon: si.siHackaday },
      { name: "Patch and Remediation Verification", icon: si.siGithubactions },
    ],
  },
  {
    title: "Cryptography & Identity Security",
    items: [
      { name: "Public-Key Cryptography", icon: si.siLetsencrypt },
      { name: "TLS/HTTPS", icon: si.siLetsencrypt },
      { name: "Hashing and Password Security", icon: si.siAuth0 },
      { name: "Digital Signatures", icon: si.siLetsencrypt },
      { name: "Multi-Factor Authentication", icon: si.siAuth0 },
      { name: "Identity and Access Management", icon: si.siAuth0 },
      { name: "SSH Key Management", icon: si.siGnuprivacyguard },
    ],
  },
  {
    title: "Reverse Engineering & Digital Forensics",
    items: [
      { name: "Ghidra", icon: si.siHackaday },
      { name: "JADX", icon: si.siAndroid },
      { name: "APK Analysis", icon: si.siAndroid },
      { name: "Android Application Security", icon: si.siAndroid },
      { name: "Static Application Analysis", icon: si.siKalilinux },
      { name: "Dynamic Application Analysis", icon: si.siKalilinux },
      { name: "File and Log Analysis", icon: si.siLinux },
      { name: "Digital Forensics Fundamentals", icon: si.siHackaday },
    ],
  },
  {
    title: "Wireless & Network Assessment",
    items: [
      { name: "Wireless Network Security", icon: si.siWireshark },
      { name: "Wi-Fi Protocol Analysis", icon: si.siWireshark },
      { name: "WPA2/WPA3 Security Fundamentals", icon: si.siWireshark },
      { name: "Wireless Traffic Analysis", icon: si.siWireshark },
      { name: "Network Segmentation Assessment", icon: si.siCloudflare },
    ],
  },
  {
    title: "Exploit Research & Security Testing",
    items: [
      { name: "Metasploit Framework", icon: si.siKalilinux },
      { name: "Proof-of-Concept Analysis", icon: si.siGithub },
      { name: "Controlled Exploit Validation", icon: si.siKalilinux },
      { name: "Fuzzing Fundamentals", icon: si.siOwasp },
      { name: "Secure Configuration Auditing", icon: si.siNginx },
      { name: "Responsible Vulnerability Disclosure", icon: si.siHackerone },
    ],
  },
];

// Very dark brand colours vanish on matte black, so fall back to the text colour.
const isDark = (hex: string) => {
  const n = parseInt(hex, 16);
  return ((n >> 16) & 255) * 0.299 + ((n >> 8) & 255) * 0.587 + (n & 255) * 0.114 < 60;
};

function GroupGrid({ groups }: { groups: { title: string; items: Item[] }[] }) {
  return (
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
  );
}

export function TechStack() {
  return (
    <section className="px-5 py-16 md:px-8">
      <p className="eyebrow">Stacks</p>
      <h2 className="mt-3 text-4xl md:text-5xl">My Tech Stack</h2>
      <GroupGrid groups={stackGroups} />

      <p className="eyebrow mt-16">Security</p>
      <h2 className="mt-3 text-4xl md:text-5xl">Hacking Arsenal</h2>
      <GroupGrid groups={securityGroups} />
    </section>
  );
}
