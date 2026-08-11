import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.GITHUB_ACTIONS ? "/Eco-Share" : "",
  assetPrefix: process.env.GITHUB_ACTIONS ? "/Eco-Share/" : undefined,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
