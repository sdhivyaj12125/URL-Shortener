// The browser only talks to this Next.js app (port 3000).
// Next.js forwards two kinds of requests to the Express backend (port 5000):
//   /api/...      -> the REST API
//   /aB72xK       -> a short link (the backend redirects to the original website)
// "fallback" means: only when no page of ours matches (login, register, dashboard are ours).
const BACKEND = process.env.BACKEND_URL || "http://localhost:5000";

module.exports = {
  async rewrites() {
    return {
      fallback: [
        { source: "/api/:path*", destination: `${BACKEND}/api/:path*` },
        { source: "/:shortCode", destination: `${BACKEND}/:shortCode` },
      ],
    };
  },
};
