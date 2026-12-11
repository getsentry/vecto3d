// This file configures the initialization of Sentry for edge features (middleware, edge routes, and so on).
// The config you add here will be used whenever one of the edge features is loaded.
// Note that this config is unrelated to the Vercel Edge Runtime and is also required when running locally.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: "https://e9a4b7c1d2f34861a90b2c3d4e5f6071@o1428573.ingest.us.sentry.io/4508234917680044",
  environment: process.env.SENTRY_ENVIRONMENT,
  initialScope: { tags: { app: "vecto3d" } },
});
