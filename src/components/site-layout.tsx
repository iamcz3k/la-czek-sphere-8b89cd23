import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandIcon } from "./brand-icons";
import { Button } from "./ui/button";
import { BackgroundVideo } from "./background-video";
import { IMAGES, profile, socials } from "@/lib/site-data";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/skills", label: "What I Do" },
  { to: "/hacking", label: "Hacking" },
  { to: "/projects", label: "Projects" },
  { to: "/playground", label: "Playground" },
  { to: "/contact", label: "Contact" },
];

export function SiteLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="page-shell min-h-screen px-2 py-2 md:px-4 md:py-4">
      <BackgroundVideo />
      <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl bg-background/85 backdrop-blur-xl">
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-4 md:flex md:justify-between md:px-8">
          <Link to="/" className="flex min-w-0 items-center gap-2.5">
            <img
              src={IMAGES.logo}
              alt="LACZEK hat logo"
              className="h-8 w-8 shrink-0 object-contain"
            />
            <span className="truncate font-display text-2xl tracking-[0.08em]">
              {profile.brand}
            </span>
          </Link>

          <nav className="hidden items-center gap-4 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ className: "text-primary" }}
                className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-primary py-2 pl-5 pr-2 text-[11px] font-bold uppercase tracking-[0.18em] text-primary-foreground transition-opacity hover:opacity-90"
            >
              Get in touch
              <span className="grid h-6 w-6 place-items-center rounded-full bg-background/25">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </nav>

          <Button
            variant="ghost"
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary hover:text-primary lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </header>

      {open && createPortal(
        <div role="dialog" aria-modal="true" aria-label="Navigation menu" className="fixed inset-0 z-[60] h-dvh overflow-y-auto overscroll-contain bg-background pb-8 animate-in fade-in duration-300 lg:hidden">
          <div className="sticky top-0 z-10 flex h-16 items-center justify-between bg-background px-5">
            <span className="font-display text-2xl tracking-[0.08em]">{profile.brand}</span>
            <Button
              variant="ghost"
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
          <nav className="flex flex-col gap-1 px-5 pt-6">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ className: "text-primary" }}
                className="border-b border-border/60 py-4 font-display text-4xl tracking-[0.04em]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-wrap gap-3 px-5 pt-8">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.name}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <BrandIcon name={s.icon} className="h-5 w-5" />
              </a>
            ))}
          </div>
          <img
            src={IMAGES.logo}
            alt=""
            aria-hidden="true"
            className="pointer-events-none ml-auto mr-6 mt-8 w-24 opacity-10 invert"
          />
        </div>, document.body
      )}

      <main>{children}</main>

      <footer className="mt-24 border-t border-border/70">
        <div className="flex flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
          <div className="flex items-center gap-3">
            <img
              src={IMAGES.logo}
              alt="LACZEK hat logo"
              className="h-8 w-8 object-contain"
            />
            <div className="flex flex-col items-start gap-2">
              <p className="text-sm text-muted-foreground">
                © {new Date().getFullYear()} {profile.brand} — {profile.name}
              </p>
              <a
                href="https://3oclock.dpdns.org"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                aria-label="Visit 3 O’Clock at 3oclock.dpdns.org"
              >
                <img
                  src="https://3oclock.dpdns.org/media/logo.png"
                  alt="3 O’Clock logo"
                  className="h-8 w-8 shrink-0 object-contain"
                />
                <span>3 O’Clock · 3oclock.dpdns.org</span>
              </a>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.name}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <BrandIcon name={s.icon} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </footer>
      </div>
    </div>
  );
}