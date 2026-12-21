import type { Metadata } from "next";
import { FileList } from "@/components/file-list";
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
    </>
  );
}
