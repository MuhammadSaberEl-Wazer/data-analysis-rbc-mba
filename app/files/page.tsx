import type { Metadata } from "next";
import { FileList } from "@/components/file-list";
import { PdfLink, pdfs } from "@/components/pdf-link";
import { lectures } from "@/lib/data";
import { courseFiles } from "@/lib/files";

export const metadata: Metadata = {
  title: "الملفات",
  description: "ملفات Excel الخاصة بالمحاضرات، قبل الشغل عليها وبعده.",
};

export default function FilesPage() {
  return (
    <>
      <h1 className="text-2xl font-bold sm:text-3xl">ملفات المحاضرات</h1>
      <p className="mt-1 mb-6 max-w-prose text-muted">
        نزّل نسخة قبل الشغل واتمرن عليها بنفسك، وبعدها قارن شغلك بنسخة بعد الشغل.
      </p>
      <FileList files={courseFiles} showLectures />
      <section className="mt-10">
        <h2 className="text-lg font-semibold">الشرح PDF</h2>
        <p className="mt-1 mb-4 max-w-prose text-muted">نفس خطوات الموقع، جاهزة للطباعة أو للمذاكرة من غير نت.</p>
        <div className="flex flex-wrap gap-2">
          <PdfLink file={pdfs.all} label="الموقع كله" />
          {lectures.map((l) => (
            <PdfLink key={l.id} file={pdfs.lecture(l.id)} label={l.name} />
          ))}
        </div>
      </section>
    </>
  );
}
