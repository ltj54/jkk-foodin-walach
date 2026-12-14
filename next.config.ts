import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
import { fileURLToPath } from "node:url";

const basePath = process.env.SITE_AT_ROOT === "1" ? "" : "/jkk-foodin-walach";
const config: NextConfig = {
  basePath,
  trailingSlash: true,
  devIndicators: false,
  agentRules: false,
  experimental: { agentUpgrade: false },
  images: { unoptimized: true },
  turbopack: { root: fileURLToPath(new URL(".", import.meta.url)) },
};

export default function nextConfig(phase: string): NextConfig {
  if (phase === PHASE_DEVELOPMENT_SERVER) {
    if (!basePath) return config;
    return {
      ...config,
      redirects() {
        return Promise.resolve([{ source: "/", destination: `${basePath}/`, basePath: false, permanent: false }]);
      },
    };
  }

  const exportConfig: NextConfig = { ...config, output: "export" };
  if (process.env.JKK_DOMENESHOP_BUILD === "1") {
    exportConfig.distDir = "private/domeneshop-out";
  }
  return exportConfig;
}
