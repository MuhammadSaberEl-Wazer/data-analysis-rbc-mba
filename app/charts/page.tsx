import type { Metadata } from "next";
import Link from "next/link";
import { BuyerCharts } from "@/components/buyer-charts";
import { RevenueDashboard } from "@/components/revenue-dashboard";

export const metadata: Metadata = {
  title: "الرسوم البيانية",
  description: "تطبيق حي على Slicer وPivotChart ببيانات ملفات المحاضرات.",
};

const link = "font-medium text-accent underline underline-offset-4";

export default function ChartsPage() {
  return (
    <>
      <h1 className="text-2xl font-bold sm:text-3xl">الرسوم البيانية</h1>
      <p className="mt-1 max-w-prose text-muted">تطبيق على بيانات ملفات المحاضرات نفسها، بعد حذف الصفوف المتكررة.</p>

      <section className="mt-8">
        <h2 className="text-xl font-semibold">تقرير إيرادات الدراجات</h2>
        <p className="mt-1 mb-4 max-w-prose text-muted">
          الأزرار هنا بتشتغل زي الـ Slicer: اختار فئة أو دولة أو سنة، والرسوم هتتغير. عشان تعملها في Excel، شوف{" "}
          <Link href="/#slicer" className={link}>
            إضافة Slicer
          </Link>{" "}
          و
          <Link href="/#pivot-chart" className={link}>
            تحويل الـ Pivot لرسم بياني
          </Link>
          .
        </p>
        <RevenueDashboard />
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold">مين بيشتري دراجة؟</h2>
        <p className="mt-1 mb-4 max-w-prose text-muted">
          إجابة الأسئلة الثلاثة المكتوبة في شيت DA Process في ملف المحاضرة الثالثة، على 1,000 عميل. عشان تعمل الرسوم دي بنفسك، شوف{" "}
          <Link href="/lectures/4" className={link}>
            المحاضرة الرابعة
          </Link>
          .
        </p>
        <BuyerCharts />
      </section>
    </>
  );
}
