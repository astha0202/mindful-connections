import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet, Link, createRootRouteWithContext, useRouter, HeadContent, Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { UnsaidProvider } from "@/lib/unsaid/store";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <div className="mono text-fluid-xs tracking-widest text-muted-foreground">404 · MIND NOT FOUND</div>
        <h1 className="mt-4 text-fluid-2xl">This thought doesn't exist.</h1>
        <p className="mt-2 text-fluid-sm text-muted-foreground">Someone unsaid it before you got here.</p>
        <Link to="/" className="inline-flex mt-6 mono text-fluid-xs tracking-widest bg-primary text-primary-foreground px-4 py-2 rounded-md">GO HOME</Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  useEffect(() => { reportLovableError(error, { boundary: "tanstack_root_error_component" }); }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <div className="mono text-fluid-xs tracking-widest text-muted-foreground">SOMETHING BROKE</div>
        <h1 className="mt-4 text-fluid-lg">This mind didn't load.</h1>
        <div className="mt-6 flex gap-2 justify-center">
          <button onClick={() => { router.invalidate(); reset(); }} className="mono text-fluid-xs bg-primary text-primary-foreground px-4 py-2 rounded-md tracking-widest">TRY AGAIN</button>
          <a href="/" className="mono text-fluid-xs border border-border px-4 py-2 rounded-md tracking-widest">GO HOME</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: "UNSAID — The internet inside your head." },
      { name: "description", content: "UNSAID is an AI-native global social network about how people think, decide, trust, forgive and disagree. Someone, somewhere, thinks like you." },
      { name: "theme-color", content: "#0a0a12" },
      { property: "og:title", content: "UNSAID — The internet inside your head." },
      { property: "og:description", content: "Say nothing. Just decide. AI is learning the things you never say." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "UNSAID" },
      { name: "twitter:description", content: "Someone, somewhere, thinks like you." },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" as any },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <UnsaidProvider>
        <Outlet />
      </UnsaidProvider>
    </QueryClientProvider>
  );
}
