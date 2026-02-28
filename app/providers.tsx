"use client";

import { useEffect } from "react";

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Defer PostHog initialization until the browser is idle
    // so it never blocks hydration or initial paint
    const initPostHog = () => {
      import("posthog-js").then((posthogModule) => {
        const posthog = posthogModule.default;
        posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY as string, {
          api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
          defaults: "2025-11-30",
          loaded: (ph) => {
            // PostHog is now ready — captures happen lazily from here
            if (process.env.NODE_ENV === "development") {
              console.log("[PostHog] Loaded after idle");
            }
          },
        });
      });
    };

    if (typeof window !== "undefined" && "requestIdleCallback" in window) {
      requestIdleCallback(initPostHog);
    } else {
      // Fallback for Safari / older browsers: defer by 3.5s
      setTimeout(initPostHog, 3500);
    }
  }, []);

  // Render children immediately — no wrapping PHProvider needed
  // since PostHog autocapture works at window level after init
  return <>{children}</>;
}
