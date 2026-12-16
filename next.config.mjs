const nextConfig = {
  devIndicators: false,
  allowedDevOrigins: ["127.0.0.1", process.env.DEV_PREVIEW_HOST].filter(Boolean),
  images: { deviceSizes: [640, 828, 1080, 1280, 1536, 1920, 2080] },
};

export default nextConfig;
