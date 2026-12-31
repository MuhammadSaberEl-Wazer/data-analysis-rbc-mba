import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CommandList } from "@/components/command-list";
import { FileList } from "@/components/file-list";
import { PdfLink, pdfs } from "@/components/pdf-link";
import { commands, lectures } from "@/lib/data";
import { courseFiles } from "@/lib/files";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return lectures.map((l) => ({ id: String(l.id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const lecture = lectures.find((l) => String(l.id) === id);
  return lecture ? { title: lecture.name, description: lecture.summary } : {};
}

export default async function LecturePage({ params }: Props) {
  const { id } = await params;
  const lecture = lectures.find((l) => String(l.id) === id);
  if (!lecture) notFound();

  return (
    <>
      <nav aria-label="المحاضرات" className="mb-6 flex flex-wrap gap-2">
        {lectures.map((l) => (
          <Link
            key={l.id}
            href={`/lectures/${l.id}`}
            aria-current={l.id === lecture.id ? "page" : undefined}
            className="flex min-h-11 items-center rounded-md border border-line bg-surface px-3 text-sm font-medium hover:border-line-strong aria-[current=page]:border-accent aria-[current=page]:bg-accent-soft aria-[current=page]:text-accent sm:px-4"
          >
            {l.name}
          </Link>
        ))}
      </nav>
      <h1 className="text-2xl font-bold text-balance sm:text-3xl">{lecture.title}</h1>
      <p className="mt-2 max-w-prose text-muted">{lecture.summary}</p>
      <p className="mt-2 max-w-prose text-muted">{lecture.dataset}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <PdfLink file={pdfs.lecture(lecture.id)} label="تحميل المحاضرة PDF" />
        <PdfLink file={pdfs.all} label="الموقع كله PDF" />
      </div>
      <section className="mt-6 mb-4">
        <h2 className="mb-2 font-semibold">ملفات المحاضرة</h2>
        <FileList files={courseFiles.filter((f) => f.lectures.includes(lecture.id))} />
      </section>
      <CommandList items={commands.filter((c) => c.lecture === lecture.id)} showLecture={false} />
    </>
  );
}
