const fs = require("fs");
const path = require("path");

// A page that asks not to be indexed (a blog draft, for example) stays out of
// the sitemap. next-sitemap runs after the build, so it reads the robots tag
// from the prerendered HTML.
function isNoindex(route) {
  const file = path.join(
    ".next/server/app",
    `${route === "/" ? "/index" : route}.html`
  );
  try {
    return /<meta name="robots" content="[^"]*noindex/.test(
      fs.readFileSync(file, "utf8")
    );
  } catch {
    return false;
  }
}

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || "https://jaspermayone.com",
  generateRobotsTxt: false, // Using Next.js native robots.ts instead
  generateIndexSitemap: true,
  exclude: [
    "/icon.png",
    "/robots.txt",
    "/blank",
    "/api/*",
    "/blog/feed.xml",
    "/blog/rss.xml",
  ],
  priority: 0.7,
  changefreq: "weekly",
  // Dynamically rendered routes are absent from the prerender manifest and
  // must be listed here to appear in the sitemap.
  additionalPaths: async (config) => [
    await config.transform(config, "/photos"),
  ],
  transform: async (config, path) => {
    // Leave out a noindex page and its Open Graph image.
    if (isNoindex(path.replace(/\/opengraph-image$/, "") || "/")) return null;

    // Higher priority for main pages
    const highPriority = ["/", "/portfolio", "/contact"];
    const mediumPriority = [
      "/now",
      "/uses",
      "/elsewhere",
      "/colophon",
      "/photos",
    ];

    let priority = 0.5;
    let changefreq = "monthly";

    if (highPriority.includes(path)) {
      priority = 1.0;
      changefreq = "weekly";
    } else if (mediumPriority.includes(path)) {
      priority = 0.7;
      changefreq = "weekly";
    }

    return {
      loc: path,
      changefreq,
      priority,
      lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
    };
  },
};
