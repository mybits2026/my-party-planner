import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/invitation",
        destination: "/wedding-invitation.html",
      },
    ];
  },
};

export default nextConfig;
