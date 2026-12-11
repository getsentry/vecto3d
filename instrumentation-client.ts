// This file configures the initialization of Sentry on the client.
// The added config here will be used whenever a users loads a page in their browser.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: "https://e9a4b7c1d2f34861a90b2c3d4e5f6071@o1428573.ingest.us.sentry.io/4508234917680044",
  environment: process.env.NEXT_PUBLIC_SENTRY_ENVIRONMENT,
  initialScope: { tags: { app: "vecto3d" } },
  // Browsers report this when a layout observer can't keep up. It isn't a bug.
  ignoreErrors: [
    "ResizeObserver loop completed with undelivered notifications.",
  ],
  // The previews restore a lost WebGL context themselves.
  beforeSend(event) {
    const message = event.exception?.values?.[0]?.value ?? "";
    return message.includes("Context Lost") ? null : event;
  },
  integrations: [
    // The app logs the failures it recovers from (SVG parsing, exports) with
    // console.error, and we want those too.
    Sentry.captureConsoleIntegration({ levels: ["error"] }),
  ],
});

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
