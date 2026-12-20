import path from "node:path";
import { fileURLToPath } from "node:url";

/** @type {import("next").NextConfig} */
const nextConfig = {
  turbopack: { root: path.dirname(fileURLToPath(import.meta.url)) },

  async redirects() {
    return [
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/impact", destination: "/impacts", permanent: true },
    ];
  },
};

export default nextConfig;
