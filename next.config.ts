import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
import { fileURLToPath } from "node:url";

const basePath = "/jkk-foodin-walach";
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
    return {
      ...config,
      redirects() {
        return Promise.resolve([{ source: "/", destination: `${basePath}/`, basePath: false, permanent: false }]);
      },
    };
  }

  return { ...config, output: "export" };
}
