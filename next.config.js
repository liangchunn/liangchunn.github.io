const { withContentCollections } = require("@content-collections/next");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  images: {
    unoptimized: true
  },
  compiler: {
    styledComponents: true
  }
};

module.exports = withContentCollections(nextConfig);
