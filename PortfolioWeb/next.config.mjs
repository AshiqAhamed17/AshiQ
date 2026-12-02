/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ["192.168.31.212"],

  // Old pages folded into the home page or removed in the redesign.
  async redirects() {
    return [
      { source: "/projects", destination: "/#projects", permanent: true },
      { source: "/experience", destination: "/#experience", permanent: true },
      { source: "/hackathons", destination: "/#experience", permanent: true },
      { source: "/research", destination: "/", permanent: true },
      { source: "/newsletter", destination: "/", permanent: true },
      { source: "/blogs", destination: "/writing", permanent: true },
      { source: "/blogs/:path*", destination: "/writing", permanent: true },
    ];
  },
};

export default nextConfig;
