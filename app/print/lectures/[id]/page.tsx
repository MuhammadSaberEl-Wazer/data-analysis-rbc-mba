import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LectureDoc } from "@/components/print-doc";
import { lectures } from "@/lib/data";
import { credits, siteName } from "@/lib/site";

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
      <div className="mb-6 border-b border-line pb-2 text-sm leading-6 text-muted">
        <p className="font-semibold text-ink">{siteName}</p>
        <p>
          {credits.course} {credits.notes}
        </p>
      </div>
      <LectureDoc lecture={lecture} />
    </div>
  );
}
