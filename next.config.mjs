/** @type {import('next').NextConfig} */
const nextConfig = {
  // Exportação estática: o site vira HTML/CSS/JS puro (pasta /out),
  // pode ser hospedado gratuitamente (Vercel, Netlify, Cloudflare Pages, GitHub Pages).
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
};
export default nextConfig;
