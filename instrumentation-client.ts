// This file configures the initialization of Sentry on the client.
// The added config here will be used whenever a users loads a page in their browser.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: "https://e9a4b7c1d2f34861a90b2c3d4e5f6071@o1428573.ingest.us.sentry.io/4508234917680044",
});

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
