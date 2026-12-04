import type { NextConfig } from "next";

const wordpressUrl = process.env.WORDPRESS_URL;

const nextConfig: NextConfig = {
  images: {
    // Allow images from the WordPress media library once WORDPRESS_URL is set.
    remotePatterns: wordpressUrl
      ? [{ protocol: "https", hostname: new URL(wordpressUrl).hostname }]
      : [],
  },
};

export default nextConfig;
