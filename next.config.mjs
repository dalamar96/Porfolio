/** @type {import('next').NextConfig} */
const nextConfig = {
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

export default nextConfig;
