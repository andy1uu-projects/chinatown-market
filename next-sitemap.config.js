/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl: process.env.SITE_URL || "https://chinatown-market.vercel.app",
    generateRobotsTxt: true, // will also create robots.txt
    sitemapSize: 7000,       // split if you have many pages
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
