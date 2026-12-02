import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
        port: '',
        pathname: '/images/**',
      },
    ],
  },
  async redirects() {
    return [
      { source: '/diensten', destination: '/services', permanent: true },
      { source: '/diensten/:slug', destination: '/services/:slug', permanent: true },
      { source: '/over-ons', destination: '/about', permanent: true },
      { source: '/analyse/:slug', destination: '/analysis/:slug', permanent: true },
      { source: '/posts', destination: '/insights', permanent: true },
      { source: '/posts/:slug', destination: '/insights/:slug', permanent: true },
      { source: '/projects', destination: '/our-work', permanent: true },
      { source: '/projects/:slug', destination: '/our-work/:slug', permanent: true },
      // Typfout in de oude case-slug (cioabella → ciaobella), in beide talen.
      { source: '/our-work/cioabella-fashion', destination: '/our-work/ciaobella-fashion', permanent: true },
      { source: '/nl/our-work/cioabella-fashion', destination: '/nl/our-work/ciaobella-fashion', permanent: true },
      // Het homepage-concept is sinds december 2026 de echte homepage.
      { source: '/home-concept', destination: '/', permanent: true },
      { source: '/nl/home-concept', destination: '/nl', permanent: true },
    ];
  },
};

export default withNextIntl(nextConfig);
