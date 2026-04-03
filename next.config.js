/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable the experimental globalNotFound feature.
  // Without this flag, Next.js 16 uses its builtin global-not-found.js for /_not-found
  // and NEVER executes app/not-found.tsx or app/global-not-found.tsx at build time.
  // With it enabled, Next.js resolves app/global-not-found.tsx and statically generates it.
};

module.exports = nextConfig;
