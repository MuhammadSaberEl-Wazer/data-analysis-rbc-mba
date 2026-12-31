import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // GitHub Pages بينشر الموقع تحت اسم الريبو، والـ workflow هو اللي بيحدد المسار
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
};

export default nextConfig;
