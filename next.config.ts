import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old Wix URLs that might be bookmarked or indexed.
  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/faq", destination: "/digitalmarketingconsultant", permanent: true },
      { source: "/contact", destination: "/contact-us", permanent: true },
    ];
  },
};

export default nextConfig;
