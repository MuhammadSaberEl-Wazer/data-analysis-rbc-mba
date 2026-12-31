import type { MetadataRoute } from "next";
import { lectures } from "@/lib/data";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/tools", "/power-bi", "/charts", "/shortcuts", "/files", ...lectures.map((l) => `/lectures/${l.id}`)].map((path) => ({
    url: siteUrl + path,
  }));
}
