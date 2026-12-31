import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { author, siteName, siteUrl } from "@/lib/site";
import "./globals.css";

const plex = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: siteName,
  authors: [{ name: author.name, url: author.linkedin }],
  title: { default: `${siteName} | أوامر Excel خطوة بخطوة`, template: `%s | ${siteName}` },
  description: "أوامر وخطوات Excel وPower BI من محاضرات مادة تحليل البيانات للدكتورة هبة الله حسن، RB College، مرتبة حسب المحاضرة والموضوع.",
  keywords: ["تحليل البيانات", "Excel", "إكسيل", "Pivot Table", "Slicer", "تنظيف البيانات", "Data Analysis", "Dashboard"],
  alternates: { canonical: "./" },
  // العنوان والوصف بيتاخدوا تلقائيًا من كل صفحة
  openGraph: {
    type: "website",
    locale: "ar_EG",
    siteName,
    url: "./",
    // عنوان كامل، لأن Next بيكرر الـ basePath لو الصورة جوه app
    images: [{ url: `${siteUrl}/opengraph-image.png`, width: 1200, height: 630, alt: "مرجع تحليل البيانات: أوامر Excel خطوة بخطوة، مع د. هبة الله حسن" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#191d1b" },
  ],
};

// بيشتغل قبل رسم الصفحة عشان الوضع الغامق ما يومضش
const themeScript = `try{var t=localStorage.getItem("theme")}catch(e){}
document.documentElement.dataset.theme=t||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={plex.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
        >
          انتقل للمحتوى
        </a>
        <Header />
        <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
