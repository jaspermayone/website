/** @type {import('next').NextConfig} */
const pkg = require("./package.json");
const childProcess = require("child_process");
import { links as rees } from "./src/lib/defs";

// Get git information
const getGitInfo = () => {
  try {
    return {
      commitHash: childProcess
        .execSync('git log --pretty=format:"%h" -n1')
        .toString()
        .trim(),
      fullCommitHash: childProcess
        .execSync('git log --pretty=format:"%H" -n1')
        .toString()
        .trim(),
      commitDate: childProcess
        .execSync("git log -1 --format=%cd")
        .toString()
        .trim(),
    };
  } catch (error) {
    // @ts-expect-error
    console.warn("Failed to get git info:", error.message);
    return {
      commitHash: "unknown",
      fullCommitHash: "unknown",
      commitDate: new Date().toISOString(),
    };
  }
};

const { commitHash, fullCommitHash, commitDate } = getGitInfo();

const withBundleAnalyzer = require("@next/bundle-analyzer")({
  enabled: process.env.ANALYZE === "true",
});

interface NextRedirectItem {
  source: string;
  destination: string;
  permanent: boolean;
}

/**
 * @import {NextConfig} from "next"
 */

/** @type {NextConfig} */
const nextConfig = {
  productionBrowserSourceMaps: false,
  // resvg has a native binary, which the bundler cannot pack.
  serverExternalPackages: ["@resvg/resvg-js"],
  experimental: {
    serverSourceMaps: false,
    optimizePackageImports: ["@opentelemetry/api", "ua-parser-js"],
  },
  // Turbo mode for faster builds
  turbopack: {
    root: __dirname,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              // umami.hogwarts.dev: the analytics script, and where it sends events.
              "script-src 'self' 'unsafe-eval' 'unsafe-inline' https://vercel.live https://va.vercel-scripts.com https://umami.hogwarts.dev",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: https: blob:",
              "font-src 'self' data:",
              "connect-src 'self' https://vercel.live https://va.vercel-scripts.com https://vitals.vercel-insights.com https://umami.hogwarts.dev",
              "frame-ancestors 'self'",
              "base-uri 'self'",
              "form-action 'self'",
            ].join("; "),
          },
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin",
          },
          {
            key: "Cross-Origin-Resource-Policy",
            value: "same-origin",
          },
          {
            key: "Cross-Origin-Embedder-Policy",
            value: "credentialless",
          },
        ],
      },
    ];
  },
  async redirects() {
    let redirects: NextRedirectItem[] = [];

    for (let redirect of rees) {
      if (redirect.slashToLink) {
        // newDestination is redirect.destination but with ?utm_source=jaspermayone.com&utm_medium=referral
        // in some cases a redirect already has query parameters, so we need to merge the utm parameters instead of just appending them

        // Ensure destination ends with / if it doesn't have a path
        let dest = redirect.destination;
        if (
          !dest.includes("?") &&
          !dest.endsWith("/") &&
          new URL(dest).pathname === "/"
        ) {
          dest = dest + "/";
        }

        let url = new URL(dest);
        url.searchParams.set("utm_source", "jaspermayone.com");
        url.searchParams.set("utm_medium", "referral");
        let newDestination = url.toString();

        redirects.push({
          source: "/to/" + redirect.slug,
          destination: newDestination,
          permanent: false, // Changed to 307 (temporary) to avoid browser caching issues
        });
      }
    }

    let someOtherRedirects = [
      {
        source: "/ss",
        destination: "/?socraticaW25=true",
        permanent: false,
      },
      {
        source: "/wit",
        destination: "/?wit=true",
        permanent: false,
      },
      {
        source: "/pwl",
        destination: "/?pwl=true",
        permanent: false,
      },
      {
        source: "/pd",
        destination: "/?pd=true",
        permanent: false,
      },
      {
        source: "/patchwork",
        destination: "/?pwl=true",
        permanent: false,
      },
      {
        source: "/phishdirectory",
        destination: "/?pd=true",
        permanent: false,
      },
      {
        source: "/mlh",
        destination: "/?mlh=true",
        permanent: false,
      },
      {
        source: "/repo",
        destination: "https://github.com/jaspermayone/website",
        permanent: true,
      },
      {
        source: "/hello",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/defaults",
        destination: "/",
        permanent: false,
      },
      {
        source: "/tip",
        destination: "/to/buy-me-a-coffee",
        permanent: true,
      },
      {
        source: "/coffee",
        destination: "/to/buy-me-a-coffee",
        permanent: true,
      },
      {
        source: "/pay",
        destination: "/to/buy-me-a-coffee",
        permanent: true,
      },
      {
        source: "/cv",
        destination: "/to/cv",
        permanent: true,
      },
      {
        source: "/resume",
        destination: "/to/cv",
        permanent: true,
      },
      {
        source: "/carbon",
        destination: "/green",
        permanent: true,
      },
      {
        source: "/appearances",
        destination: "/elsewhere",
        permanent: true,
      },
      // Pages that are now sections of other pages. These are temporary (307)
      // so that a merge can be reversed without a cached permanent redirect.
      {
        source: "/conferences",
        destination: "/events#conferences",
        permanent: false,
      },
      {
        source: "/hackathons",
        destination: "/events#hackathons",
        permanent: false,
      },
      {
        source: "/hardware",
        destination: "/",
        permanent: false,
      },
      {
        source: "/pfp",
        destination: "/contact",
        permanent: false,
      },
      {
        // The colophon and uses pages were removed in v6.
        source: "/uses",
        destination: "/",
        permanent: false,
      },
      {
        source: "/colophon",
        destination: "/",
        permanent: false,
      },
      {
        source: "/keys",
        destination: "/verify#keys",
        permanent: false,
      },
      {
        source: "/gpg",
        destination: "/keys/gpg",
        permanent: false,
      },
      {
        source: "/ssh",
        destination: "/keys/ssh",
        permanent: false,
      },
      {
        source: "/opengraph-image.png",
        destination: "/opengraph-image",
        permanent: true,
      },
    ];

    redirects.push(...someOtherRedirects);

    return redirects;
  },
  compiler: {
    removeConsole:
      process.env.NODE_ENV === "production"
        ? {
            exclude: ["error", "warn"],
          }
        : false,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "jasper.cv",
      },
    ],
    // Remote images change rarely. Keep optimized variants for 31 days.
    minimumCacheTTL: 60 * 60 * 24 * 31,
    // Gallery sources stop at 1600 pixels. Larger variants add cache use
    // with no added source detail.
    deviceSizes: [640, 750, 828, 1080, 1200, 1600],
    qualities: [60, 75],
  },
  env: {
    APP_VERSION: pkg.version,
    COMMIT_HASH: commitHash,
    FULL_COMMIT_HASH: fullCommitHash,
    COMMIT_DATE: commitDate,
  },
  reactStrictMode: true,
  // Additional Bun-friendly settings
  webpack: (config, { isServer }) => {
    config.resolve.conditionNames?.unshift("bun");
    if (isServer) {
      // Use Bun for server-side code
      config.optimization = {
        ...config.optimization,
        minimize: true,
      };
    }
    return config;
  },
};

module.exports = withBundleAnalyzer(nextConfig);
