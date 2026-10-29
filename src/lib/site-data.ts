export const LOGO = "/images/logo-hat.png";

export const IMAGES = {
  logo: "/images/logo-hat.png",
  logoLegacy: "/images/laczek-logo.jpg",
  figureSofa: "/images/figure-sofa.png",
  hackerDesk: "/images/hacker-desk.png",
  brain: "/images/brain.jpg",
  spy: "/images/spy.jpg",
  hacker: "/images/joker-pixel.png",
  studio: "/images/studio.jpg",
  filmmaker: "/images/filmmaker.png",
  hatOutline: "/images/hat-outline.png",
  hatSilhouette: "/images/hat-silhouette.png",
  portrait: "/images/hero-portrait.png",
  techMeme: "/images/tech-meme.png",
};

export const WHATSAPP_NUMBER = "256704232796";

export const wa = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const tg = (message: string) =>
  `https://t.me/sfw_czek?text=${encodeURIComponent(message)}`;

export const socials = [
  {
    name: "Instagram",
    handle: "@iamczek",
    href: "https://instagram.com/iamczek",
    icon: "instagram" as const,
  },
  {
    name: "X (Twitter)",
    handle: "@iam_czek",
    href: "https://x.com/iam_czek",
    icon: "x" as const,
  },
  {
    name: "Twitch",
    handle: "@iamcz3k",
    href: "https://twitch.tv/iamcz3k",
    icon: "twitch" as const,
  },
  {
    name: "TikTok",
    handle: "@iamczek",
    href: "https://tiktok.com/@iamczek",
    icon: "tiktok" as const,
  },
  {
    name: "Telegram",
    handle: "@sfw_czek",
    href: "https://t.me/sfw_czek",
    icon: "telegram" as const,
  },
  {
    name: "WhatsApp",
    handle: "+256 704 232 796",
    href: wa("Hello LaCzek"),
    icon: "whatsapp" as const,
  },
];

export const hobbies = [
  {
    slug: "music",
    title: "Music Production",
    image: IMAGES.studio,
    blurb:
      "Beats, mixing and full arrangements built in the DAW — from mystery keys and trombones to hard 128 BPM leads.",
    cta: { label: "Make music with me", href: wa("Hello LaCzek, I want to make music with you.") },
  },
  {
    slug: "software",
    title: "Software Developing",
    image: IMAGES.filmmaker,
    blurb:
      "Websites and web apps built end to end — clean interfaces, fast pages and things that actually ship.",
    cta: { label: "See my work", href: "https://laczekstream.qzz.io" },
  },
  {
    slug: "hacking",
    title: "Hacking",
    image: IMAGES.hacker,
    blurb:
      "Security work and hacking courses. Lessons and jobs are booked on WhatsApp.",
    cta: {
      label: "Book on WhatsApp",
      href: wa("Hello LaCzek, I am interested in your hacking courses."),
    },
  },
  {
    slug: "psychology",
    title: "Psychologist",
    image: IMAGES.brain,
    blurb:
      "Reading people, behaviour patterns and the mind — the quiet skill behind everything else I do.",
    cta: { label: "Talk to me", href: wa("Hello LaCzek, I would like to talk about psychology.") },
  },
  {
    slug: "spy",
    title: "Spy",
    image: IMAGES.spy,
    blurb:
      "Information, observation and discretion. Eyes open, mouth shut, suit on.",
    cta: { label: "Discreet enquiry", href: wa("Hello LaCzek, I have a discreet enquiry.") },
  },
];

const BIRTH_DATE = new Date("2007-10-30T00:00:00Z");

const EAST_AFRICA_OFFSET_MS = 3 * 60 * 60 * 1000;

export function currentAge(now: Date = new Date()) {
  // Use Uganda's calendar date (East Africa Time, UTC+3).
  const eastAfricaNow = new Date(now.getTime() + EAST_AFRICA_OFFSET_MS);
  let age = eastAfricaNow.getUTCFullYear() - BIRTH_DATE.getUTCFullYear();
  const beforeBirthday =
    eastAfricaNow.getUTCMonth() < BIRTH_DATE.getUTCMonth() ||
    (eastAfricaNow.getUTCMonth() === BIRTH_DATE.getUTCMonth() &&
      eastAfricaNow.getUTCDate() < BIRTH_DATE.getUTCDate());
  if (beforeBirthday) age -= 1;
  return age;
}

export const profile = {
  name: "Titus LaCzek",
  brand: "LACZEK",
  born: "30 October 2007",
  birthDate: "2007-10-30",
  get age() {
    return currentAge();
  },
  nationality: "South African & Ugandan — born in Uganda",
  father: "South African dad",
  mother: "Ugandan mom",
  siblings: 7,
  beliefs: "Atheist",
};

export const hackTargets = [
  { name: "WhatsApp", icon: "whatsapp" as const },
  { name: "Instagram", icon: "instagram" as const },
  { name: "Facebook", icon: "facebook" as const },
  { name: "Snapchat", icon: "snapchat" as const },
  { name: "TikTok", icon: "tiktok" as const },
  { name: "Telegram", icon: "telegram" as const },
  { name: "X (Twitter)", icon: "x" as const },
  { name: "Gmail / Email", icon: "gmail" as const },
  { name: "Discord", icon: "discord" as const },
  { name: "Twitch", icon: "twitch" as const },
].map((t) => ({
  ...t,
  href: wa(`Hello LaCzek, I want to book a hacking job for ${t.name}.`),
}));