/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compiler: {
    // Required for styled-components SSR: stable class names and displayNames.
    styledComponents: true,
  },
  output: 'standalone',
};

export default nextConfig;
