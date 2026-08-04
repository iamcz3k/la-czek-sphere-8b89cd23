import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "LACZEK — Titus LaCzek | Producer, Developer & Security" },
      {
        name: "description",
        content:
          "LACZEK — the official portfolio of Titus LaCzek: music production, web development, security courses, psychology and intel. Projects, socials and direct contact.",
      },
      {
        name: "google-site-verification",
        content: "DlwJ4vAfvt_t1JAwg4zfKagSY6wymlg0PaZZyKQ3upo",
      },
      { name: "author", content: "Titus LaCzek" },
      { property: "og:title", content: "LACZEK — Titus LaCzek" },
      {
        property: "og:description",
        content:
          "LACZEK — portfolio of Titus LaCzek: music production, web development, security courses, psychology and intel.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "LACZEK" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@iam_czek" },
      { name: "twitter:title", content: "LACZEK — Titus LaCzek" },
      { name: "twitter:description", content: "LACZEK — portfolio of Titus LaCzek: music, code, security and psychology." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/e2b1834b-2c04-4c41-8be6-505ec7e4fe2d/id-preview-eb5125b5--6553807d-134e-4484-8a33-221ce3a5925c.lovable.app-1785725124869.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/e2b1834b-2c04-4c41-8be6-505ec7e4fe2d/id-preview-eb5125b5--6553807d-134e-4484-8a33-221ce3a5925c.lovable.app-1785725124869.png" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow:wght@300;400;500;600;700;800&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/favicon.png" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              "@id": "https://laczek.dpdns.org/#website",
              name: "LACZEK",
              alternateName: ["LA CZEK", "LACZEK V3", "Titus LaCzek"],
              url: "https://laczek.dpdns.org/",
              inLanguage: "en",
              publisher: { "@id": "https://laczek.dpdns.org/#person" },
            },
            {
              "@type": "Person",
              "@id": "https://laczek.dpdns.org/#person",
              name: "Titus LaCzek",
              alternateName: "LACZEK",
              url: "https://laczek.dpdns.org/",
              image: "https://laczek.dpdns.org/images/hero-portrait.png",
              birthDate: "2007-10-30",
              nationality: ["South African", "Ugandan"],
              jobTitle: "Music Producer, Software Developer & Security Trainer",
              knowsAbout: [
                "Music Production",
                "Software Development",
                "Web Development",
                "Cybersecurity",
                "Psychology",
                "Open Source Intelligence",
              ],
              sameAs: [
                "https://instagram.com/iamczek",
                "https://x.com/iam_czek",
                "https://twitch.tv/iamcz3k",
                "https://tiktok.com/@iamczek",
                "https://t.me/sfw_czek",
              ],
            },
          ],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
