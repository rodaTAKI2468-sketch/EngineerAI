import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // The public company website is static at this stage, so it can be hosted
  // on Cloudflare Pages without a paid server or runtime.
  output: "export",
  trailingSlash: true,
};

export default nextConfig;
