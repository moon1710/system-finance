/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // WARNING: This completely ignores ESLint during builds
    // Only use this for emergency deployments
    ignoreDuringBuilds: true,
  },
  typescript: {
    // WARNING: This ignores TypeScript errors during builds
    // Only uncomment if absolutely necessary
    // ignoreBuildErrors: true,
  },
};

module.exports = nextConfig;
