export const siteName = "مرجع تحليل البيانات";

/** المسار اللي الموقع منشور تحته، وفاضي لو الموقع على الدومين نفسه */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** عنوان الموقع بيتحدد وقت الـ build: من SITE_URL على GitHub Pages، أو من Vercel */
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = process.env.SITE_URL || (host ? `https://${host}` : "http://localhost:4837");

export const author = {
  name: "محمد صابر",
  linkedin: "https://www.linkedin.com/in/muhammad-saber-0bb163219/",
  whatsapp: "https://wa.me/201120182725",
};
