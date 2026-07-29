import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/madology"],
    },
    sitemap: "https://madsphere.in/sitemap.xml",
  };
}
