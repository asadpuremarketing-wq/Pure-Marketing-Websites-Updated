/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["framer-motion"],
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/services/web-development",
        destination: "/services/lead-generation",
        permanent: true,
      },
      // Short-form video is now part of Social Media Management.
      {
        source: "/services/video-production",
        destination: "/services/social-media-management",
        permanent: true,
      },
      // Common alternate URLs for the AI automation service.
      {
        source: "/services/ai-receptionist",
        destination: "/services/ai-automation",
        permanent: true,
      },
      {
        source: "/ai-receptionist",
        destination: "/services/ai-automation",
        permanent: true,
      },
      {
        source: "/services/google-meta-ads",
        destination: "/services/lead-generation",
        permanent: true,
      },
      // Legacy purchase flow with public monthly pricing. The site does not
      // display pricing, so it's redirected rather than left publicly
      // reachable. Underlying files are untouched.
      {
        source: "/checkout",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/checkout/success",
        destination: "/contact",
        permanent: true,
      },
      // Discontinued industries - no longer taking on restaurants or real
      // estate agents as clients. Redirected to the industries hub since
      // these URLs are already indexed. The page files have been removed.
      {
        source: "/industries/restaurants",
        destination: "/industries",
        permanent: true,
      },
      {
        source: "/industries/real-estate",
        destination: "/industries",
        permanent: true,
      },
      // Retired blog posts for discontinued industries (restaurants, real
      // estate agents, and landscaping - landscaping was never a real
      // industry page on this site). Redirected rather than left as 404s
      // since these URLs may already be indexed. Underlying content files
      // and BLOG_CONTENT map entries are untouched.
      {
        source: "/blog/gta-restaurant-marketing-guide",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/blog/real-estate-agent-video-marketing",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/blog/landscaping-company-lead-generation",
        destination: "/blog",
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "randomuser.me",
      },
    ],
  },
};

export default nextConfig;
