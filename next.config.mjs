import { withSentryConfig } from "@sentry/nextjs/config";

/** @type {import('next').NextConfig} */
const productionMonitoring = process.env.VERCEL_ENV === "production";
const nextConfig = {
  env: { NEXT_PUBLIC_PORTFOLIO_MONITORING: productionMonitoring ? "enabled" : "disabled" },
  async headers() {
    const noindex = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
    return [
      ...(process.env.VERCEL_ENV === "preview" || process.env.VERCEL_ENV === "development"
        ? [{ source: "/:path*", headers: noindex }]
        : []),
      { source: "/api/:path*", headers: noindex },
    ];
  },
};

export default productionMonitoring ? withSentryConfig(nextConfig, {
  org: "beach-breeze-studios-llc",
  project: "mainportfolio",
  silent: !process.env.CI,
  widenClientFileUpload: true,
  telemetry: false,
  sourcemaps: { delete: true },
}) : nextConfig;
