export const siteName = "مرجع تحليل البيانات";

/** المسار اللي الموقع منشور تحته، وفاضي لو الموقع على الدومين نفسه */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** عنوان الموقع بيتحدد وقت الـ build: من SITE_URL على GitHub Pages، أو من Vercel */
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = process.env.SITE_URL || (host ? `https://${host}` : "http://localhost:4837");

/** مصدر المحتوى: بيظهر في الفوتر وفي ملفات الـ PDF */
export const credits = {
  course: "محاضرات مادة تحليل البيانات للدكتورة هبة الله حسن، RB College.",
  notes: "الخطوات من تجميع الزملاء في مجموعة الدراسة، وبالأخص د. خالد صلاح، ومعاها توضيحات مضافة.",
};

export const author = {
  name: "محمد صابر",
  linkedin: "https://www.linkedin.com/in/muhammad-saber-0bb163219/",
  whatsapp: "https://wa.me/201120182725",
};
