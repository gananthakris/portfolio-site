import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://gokulai.dev", lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
