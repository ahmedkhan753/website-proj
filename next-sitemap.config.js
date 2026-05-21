/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://exploretooltech.com",
  generateRobotsTxt: true,
  outDir: "./out",
  generateIndexSitemap: false,
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
  },
};
