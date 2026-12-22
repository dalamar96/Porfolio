// This file configures the initialization of Sentry on the server.
// The config you add here will be used whenever the server handles a request.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from "@sentry/nextjs";

// Never emit preview or local testing events to the production Sentry project.
if (process.env.NEXT_PUBLIC_PORTFOLIO_MONITORING === "enabled") Sentry.init({
  dsn: "https://e9dfb4a655c8ac279338aa29638b9da3@o4507306554949632.ingest.us.sentry.io/4507306558554112",

  // Adjust this value in production, or use tracesSampler for greater control
  tracesSampleRate: 1,

  // Setting this option to true will print useful information to the console while you're setting up Sentry.
  debug: false,

  // Uncomment the line below to enable Spotlight (https://spotlightjs.com)
  // spotlight: process.env.NODE_ENV === 'development',
});
