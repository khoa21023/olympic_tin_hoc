import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: {
    // @ts-ignore - explicitly disabling for dev mode
    buildActivity: false,
  },
};

export default nextConfig;
