// This file configures the initialization of Sentry for edge features (middleware, edge routes, and so on).
// The config you add here will be used whenever one of the edge features is loaded.
// Note that this config is unrelated to the Vercel Edge Runtime and is also required when running locally.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from "@sentry/nextjs";

// Never emit preview or local testing events to the production Sentry project.
if (process.env.NEXT_PUBLIC_PORTFOLIO_MONITORING === "enabled") Sentry.init({
  dsn: "https://e9dfb4a655c8ac279338aa29638b9da3@o4507306554949632.ingest.us.sentry.io/4507306558554112",

  // Adjust this value in production, or use tracesSampler for greater control
  tracesSampleRate: 1,

  // Setting this option to true will print useful information to the console while you're setting up Sentry.
  debug: false,
});
