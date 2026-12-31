import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LectureDoc } from "@/components/print-doc";
import { lectures } from "@/lib/data";
import { siteName } from "@/lib/site";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return lectures.map((l) => ({ id: String(l.id) }));
}

export const metadata: Metadata = {
  title: "نسخة الطباعة",
  robots: { index: false },
};

/** محاضرة واحدة للطباعة، والسكريبت بيحولها لـ PDF */
export default async function PrintLecture({ params }: Props) {
  const { id } = await params;
  const lecture = lectures.find((l) => String(l.id) === id);
  if (!lecture) notFound();
  return (
    <div className="print-doc print-lone">
      <p className="mb-6 border-b border-line pb-2 text-sm text-muted">
        {siteName}: مادة تحليل البيانات مع د. هبة الله حسن
      </p>
      <LectureDoc lecture={lecture} />
    </div>
  );
}
