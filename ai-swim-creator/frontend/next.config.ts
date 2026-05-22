import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // No basePath — code-server strips /proxy/3006/ before forwarding
  // assetPrefix adds /proxy/3006/ to all asset URLs so browser loads them correctly
  assetPrefix: process.env.ASSET_PREFIX || "",
};

export default nextConfig;
