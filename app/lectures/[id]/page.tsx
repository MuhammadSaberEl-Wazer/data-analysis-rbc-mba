import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CommandList } from "@/components/command-list";
import { commands, lectures } from "@/lib/data";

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
      <dl className="mt-6 mb-2 grid gap-x-10 gap-y-4 border-y border-line py-4 text-sm sm:grid-cols-[auto_1fr]">
        <div>
          <dt className="text-muted">ملف المحاضرة</dt>
          <dd className="font-medium">
            <bdi dir="ltr">{lecture.file}</bdi>
          </dd>
        </div>
        <div>
          <dt className="text-muted">البيانات</dt>
          <dd className="font-medium">{lecture.dataset}</dd>
        </div>
      </dl>
      <CommandList items={commands.filter((c) => c.lecture === lecture.id)} showLecture={false} />
    </>
  );
}
