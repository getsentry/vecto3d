// This file configures the initialization of Sentry on the server.
// The config you add here will be used whenever the server handles a request.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: "https://e9a4b7c1d2f34861a90b2c3d4e5f6071@o1428573.ingest.us.sentry.io/4508234917680044",
  environment: process.env.SENTRY_ENVIRONMENT,
  initialScope: { tags: { app: "vecto3d" } },
});
