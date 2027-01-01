import type { MetadataRoute } from "next";
import { siteUrl } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/classic", "/wall"].map((path) => ({ url: siteUrl + path }));
}
