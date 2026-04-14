import type { MetadataRoute } from "next";

function siteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";
}

export default function sitemap(): MetadataRoute.Sitemap {
  const url = siteUrl();
  return [
    {
      url,
      lastModified: new Date()
    }
  ];
}

