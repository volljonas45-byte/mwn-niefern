import type { NextConfig } from "next";

// Auf GitHub Pages läuft die Seite als Projektseite unter /mwn-niefern/.
// Die GitHub-Action setzt NEXT_PUBLIC_BASE_PATH="/mwn-niefern"; lokal ist es leer.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Statischer Export für GitHub Pages (erzeugt ./out)
  output: "export",
  trailingSlash: true,
  basePath: basePath || undefined,
  images: {
    // Eigener Loader stellt den basePath auch den Bild-URLs voran.
    loader: "custom",
    loaderFile: "./imageLoader.ts",
  },
};

export default nextConfig;
