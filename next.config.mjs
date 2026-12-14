/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.worldota.net",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "staging-images.favotrip.nl",
        port: "",
        pathname: "/**", // allow all image paths
      },
      {
        protocol: "https",
        hostname: "images.favotrip.nlnull",
        port: "",
        pathname: "/**", // allow all image paths
      },
      {
        protocol: "https",
        hostname: "images.favotrip.nl",
        port: "",
        pathname: "/**", // allow all image paths
      },
      {
        protocol: "https",
        hostname: "images.prod.favotrip.nl",
        port: "",
        pathname: "/**", // allow all image paths
      },
    ],
  },
};

export default nextConfig;
