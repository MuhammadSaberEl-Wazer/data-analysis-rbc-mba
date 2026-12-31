import { Download as DownloadIcon } from "lucide-react";
import Link from "next/link";
import { lectures } from "@/lib/data";
import { type CourseFile, type Download, fileSize } from "@/lib/files";
import { basePath } from "@/lib/site";

export function FileList({ files, showLectures = false }: { files: CourseFile[]; showLectures?: boolean }) {
  return (
    <ul className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-surface">
      {files.map((f) => (
        <li key={f.id} className="flex flex-col gap-4 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <div className="min-w-0">
            <p className="font-semibold">
              {f.title}{" "}
              <bdi dir="ltr" className="text-sm font-normal text-muted">
                {f.name}
              </bdi>
            </p>
            <p className="mt-1 max-w-prose text-sm text-muted">{f.done}</p>
            {showLectures && f.lectures.length > 0 && (
              <p className="mt-1 flex flex-wrap gap-x-4 text-sm">
                {f.lectures.map((id) => (
                  <Link
                    key={id}
                    href={`/lectures/${id}`}
                    className="flex min-h-9 items-center font-medium text-accent underline-offset-4 hover:underline"
                  >
                    {lectures.find((l) => l.id === id)?.name}
                  </Link>
                ))}
              </p>
            )}
          </div>
          <div className="flex shrink-0 flex-col gap-2 sm:flex-row sm:flex-wrap lg:max-w-md lg:justify-end">
            {f.before && (
              <DownloadLink file={f.before} label={f.after ? "قبل الشغل" : "الملف الأصلي"} name={f.name} />
            )}
            {f.set?.map((s) => (
              <DownloadLink key={s.label} file={s.file} label={s.label} name={f.title} />
            ))}
            {f.after && <DownloadLink file={f.after} label={f.before ? "بعد الشغل" : "الملف النهائي"} name={f.name} />}
          </div>
        </li>
      ))}
    </ul>
  );
}

function DownloadLink({ file, label, name }: { file: Download; label: string; name: string }) {
  return (
    <a
      href={basePath + file.href}
      download
      aria-label={`تحميل ${name}، ${label}، ${fileSize(file.bytes)}`}
      className="flex min-h-11 items-center gap-2 rounded-md border border-line px-4 text-sm font-medium hover:border-accent hover:text-accent"
    >
      <DownloadIcon className="size-4 shrink-0" aria-hidden />
      {label}
      <bdi dir="ltr" className="ms-auto ps-2 font-normal text-muted tabular-nums">
        {fileSize(file.bytes)}
      </bdi>
    </a>
  );
}
