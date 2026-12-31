import { statSync } from "node:fs";
import { join } from "node:path";
import { FileText } from "lucide-react";
import { lectures } from "@/lib/data";
import { fileSize } from "@/lib/files";
import { basePath, siteName } from "@/lib/site";

/** الملفات بيعملها scripts/pdf.mjs (pnpm pdf) */
export const pdfs = {
  all: { href: "/downloads/pdf/all.pdf", name: `${siteName} - كل المحاضرات.pdf`, label: "الموقع كله PDF" },
  lecture: (id: number) => ({
    href: `/downloads/pdf/lecture-${id}.pdf`,
    name: `${siteName} - ${lectures.find((l) => l.id === id)?.name}.pdf`,
    label: "المحاضرة PDF",
  }),
};

/** الحجم بيتقري وقت الـ build، ولو الملف مش موجود الزرار مش بيظهر */
function bytes(href: string) {
  try {
    return statSync(join(process.cwd(), "public", href)).size;
  } catch {
    return null;
  }
}

export function PdfLink({ file, label = file.label }: { file: { href: string; name: string; label: string }; label?: string }) {
  const size = bytes(file.href);
  if (size === null) return null;
  return (
    <a
      href={basePath + file.href}
      download={file.name}
      aria-label={`تحميل ${label}، ${fileSize(size)}`}
      className="no-print inline-flex min-h-11 items-center gap-2 rounded-md border border-line bg-surface px-4 text-sm font-medium hover:border-accent hover:text-accent"
    >
      <FileText className="size-4 shrink-0" aria-hidden />
      {label}
      <bdi dir="ltr" className="ps-1 font-normal text-muted tabular-nums">
        {fileSize(size)}
      </bdi>
    </a>
  );
}
