/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // As imagens do products.json vêm do picsum.photos, que redireciona
    // para fastly.picsum.photos. Ambos precisam estar liberados para o next/image.
    remotePatterns: [
      { protocol: 'https', hostname: 'picsum.photos' },
      { protocol: 'https', hostname: 'fastly.picsum.photos' },
    ],
  },
};

export default nextConfig;
