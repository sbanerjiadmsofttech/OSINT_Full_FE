/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: [
      "@sparticuz/chromium",
      "puppeteer-core",
      "@neslinesli93/qpdf-wasm",
    ],
    outputFileTracingIncludes: {
      "/api/generate-pdf-report": [
        "./lib/vendor/qpdf-wasm/**/*",
        "./node_modules/@neslinesli93/qpdf-wasm/dist/**/*",
      ],
    },
  },
  images: {
    domains: ["*"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
      {
        protocol: "http",
        hostname: "**",
      },
    ],
  },
  trailingSlash: false,
};

export default nextConfig;
