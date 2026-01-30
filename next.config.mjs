/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // ISSO é o que faltava pra Hostinger
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
