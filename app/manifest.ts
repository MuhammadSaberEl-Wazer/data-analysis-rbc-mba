import type { MetadataRoute } from "next";
import { basePath, siteName } from "@/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteName,
    short_name: "تحليل البيانات",
    lang: "ar",
    dir: "rtl",
    start_url: `${basePath}/`,
    display: "standalone",
    background_color: "#f7f8f8",
    theme_color: "#107c41",
    icons: [
      { src: `${basePath}/icon-192.png`, sizes: "192x192", type: "image/png" },
      { src: `${basePath}/icon-512.png`, sizes: "512x512", type: "image/png" },
    ],
  };
}
