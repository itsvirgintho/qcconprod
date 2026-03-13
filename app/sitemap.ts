import type { MetadataRoute } from "next";

const baseUrl = "https://qcconprod.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/products",
    "/color-charts",
    "/architects-specifiers",
    "/contractors",
    "/distributors",
    "/resources",
    "/gallery",
    "/contacts",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
