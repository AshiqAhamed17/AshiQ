/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ["192.168.31.212"],

  // Old pages folded into the home page or removed in the redesign.
  async redirects() {
    return [
      // Old *.vercel.app addresses -> the custom domain. Exact hosts only, so preview deployments keep working.
      ...["ashqq.vercel.app", "ashiq.vercel.app"].map((host) => ({
        source: "/:path*",
        has: [{ type: "host", value: host }],
        destination: "https://www.ashq.xyz/:path*",
        permanent: true,
      })),
      // Short links. Temporary (307) so browsers don't cache them if a target changes.
      { source: "/gh", destination: "https://github.com/AshiqAhamed17", permanent: false },
      { source: "/x", destination: "https://x.com/AshiqAhamed_", permanent: false },
      { source: "/li", destination: "https://www.linkedin.com/in/ashiq-n17/", permanent: false },
      { source: "/cf", destination: "https://codeforces.com/profile/AshiqAhamed", permanent: false },
      { source: "/resume", destination: "/Resume0.pdf", permanent: false },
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
