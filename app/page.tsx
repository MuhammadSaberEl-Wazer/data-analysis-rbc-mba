import { Browser } from "@/components/browser";
import { PdfLink, pdfs } from "@/components/pdf-link";

export default function Home() {
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <h1 className="text-2xl font-bold sm:text-3xl">أوامر تحليل البيانات</h1>
        <PdfLink file={pdfs.all} label="تحميل الموقع كله PDF" />
      </div>
      <p className="mt-1 mb-3 max-w-prose text-muted">
        ابحث عن الأمر، أو اختار المحاضرة والموضوع، وافتحه تلاقي الخطوات بالترتيب.
      </p>
      <Browser />
    </>
  );
}
