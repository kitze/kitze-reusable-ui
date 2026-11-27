import type { NextConfig } from "next";

const config: NextConfig = {
  basePath: "/kitze-reusable-ui",
  enablePrerenderSourceMaps: false,
  experimental: {
    optimizePackageImports: ["@icons-pack/react-simple-icons", "lucide-react"],
    serverSourceMaps: false,
    turbopackSourceMaps: false,
  },
  images: { unoptimized: true },
  output: "export",
};
export default config;
