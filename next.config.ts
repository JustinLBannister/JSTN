import path from "node:path";
import type { NextConfig } from "next";

const wordpressUrl = process.env.WORDPRESS_URL;

const nextConfig: NextConfig = {
  sassOptions: {
    // Lets every .scss file write `@use "abstracts" as *;`
    loadPaths: [path.join(process.cwd(), "styles")],
  },
  images: {
    remotePatterns: [
      // The current site's media library, where the project screenshots live today.
      { protocol: "https", hostname: "justinlbannister.com", pathname: "/wp-content/uploads/**" },
      // The headless WordPress media library, once WORDPRESS_URL is set.
      ...(wordpressUrl ? [{ protocol: "https" as const, hostname: new URL(wordpressUrl).hostname }] : []),
    ],
  },
};

export default nextConfig;
