import type { NextConfig } from "next";

const toLang = (lang: "en" | "vi") => ({
  source: "/",
  destination: `/${lang}`,
  permanent: false,
});

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com" }],
  },
  // "/" goes to the visitor's last chosen language, then their browser's, then Vietnamese.
  async redirects() {
    return [
      { ...toLang("en"), has: [{ type: "cookie", key: "lang", value: "en" }] },
      { ...toLang("vi"), has: [{ type: "cookie", key: "lang", value: "vi" }] },
      { ...toLang("en"), has: [{ type: "header", key: "accept-language", value: "en.*" }] },
      toLang("vi"),
    ];
  },
};

export default nextConfig;
