/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "http", hostname: "127.0.0.1", port: "8000" },
      { protocol: "http", hostname: "localhost", port: "8000" },
      { protocol: "https", hostname: "**.pythonanywhere.com" },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // Stops the site being embedded in iframes (clickjacking)
          { key: "X-Frame-Options", value: "DENY" },
          // Browsers must respect declared content types
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Don't leak full URLs to other sites
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // This site never needs camera/mic/location
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
