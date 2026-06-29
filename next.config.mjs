/** @type {import('next').NextConfig} */
const repo = "grazebox_mw";
const isProd = process.env.NODE_ENV === "production";

// Static export for GitHub Pages. basePath/assetPrefix point at the project
// subpath (https://<user>.github.io/grazebox_mw). Drop both if you later move
// to a custom domain or a root deploy.
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  basePath: isProd ? `/${repo}` : "",
  assetPrefix: isProd ? `/${repo}/` : "",
  trailingSlash: true,
};
export default nextConfig;
