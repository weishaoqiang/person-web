/** @type {import('next').NextConfig} */
const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? '';
const isGitHubPages = process.env.GITHUB_PAGES === 'true';
const isUserOrOrgPages = repoName.endsWith('.github.io');
const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH ??
  (isGitHubPages && repoName && !isUserOrOrgPages ? `/${repoName}` : '');

const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  ...(basePath
    ? {
        basePath,
        assetPrefix: basePath,
      }
    : {}),
};

export default nextConfig;
