export const siteName = "مرجع تحليل البيانات";

/** Vercel بيحدد عنوان الموقع وقت الـ build، فلو العنوان اتغيّر المعاينة بتتغير معاه */
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = host ? `https://${host}` : "http://localhost:4837";

export const author = {
  name: "محمد صابر",
  linkedin: "https://www.linkedin.com/in/muhammad-saber-0bb163219/",
  whatsapp: "https://wa.me/201120182725",
};
