import type { IConfig } from "next-sitemap";

const config: IConfig = {
    siteUrl: process.env.SITE_URL || "https://chinatown-market.vercel.app",
    generateRobotsTxt: true, // will also create robots.txt
    sitemapSize: 7000,
    changefreq: "weekly",
    priority: 0.7,
    exclude: [], // optional: exclude routes
    robotsTxtOptions: {
        policies: [
            { userAgent: "*", allow: "/" },
            { userAgent: "*", disallow: [] },
        ],
        additionalSitemaps: [
            "https://chinatown-market.vercel.app/sitemap-0.xml",
        ],
    },
};

export default config;
