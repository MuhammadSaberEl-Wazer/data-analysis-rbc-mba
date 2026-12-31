import { type Command, type Lecture, commands, topics } from "@/lib/data";
import { courseFiles } from "@/lib/files";
import { Keys, Rich } from "./rich";

/**
 * نسخة الطباعة: كل أمر مفتوح بالكامل، من غير زراير.
 * السكريبت scripts/pdf.mjs بيحوّل الصفحات دي لملفات PDF.
 */

function KeyTag({ label }: { label: string }) {
  if (/^(Ctrl|Alt|Shift)\+/.test(label)) return <Keys combo={label} />;
  return (
    <bdi dir="ltr" className="rounded bg-sunken px-1.5 py-0.5 text-[0.8125rem] leading-5 font-medium text-muted">
      {label}
    </bdi>
  );
}

function PrintCommand({ command: c, index }: { command: Command; index: number }) {
  return (
    <article className="print-avoid border-t border-line py-5 first:border-t-0">
      <h3 className="flex flex-wrap items-center gap-x-3 gap-y-1 text-lg font-semibold">
        <span>
          <span className="text-accent tabular-nums">{index}.</span> {c.title}
        </span>
        {c.keys?.map((k) => (
          <KeyTag key={k} label={k} />
        ))}
      </h3>
      <p className="mt-1 text-muted">{c.goal}</p>

      {c.formula && (
        <p className="mt-3 rounded-md border border-line px-3 py-2" dir="ltr">
          <span className="me-2 font-serif text-sm text-muted italic">fx</span>
          <code className="font-mono text-sm break-words">{c.formula}</code>
        </p>
      )}

      <ol className="mt-3 space-y-1">
        {c.steps.map((s, i) => (
          <li key={i} className="flex gap-3">
            <span className="w-5 shrink-0 text-center leading-7 font-semibold text-accent tabular-nums">{i + 1}</span>
            <span className="min-w-0 leading-7">
              <Rich text={s} />
            </span>
          </li>
        ))}
      </ol>

      {c.example && (
        <ul className="mt-3 space-y-1.5 text-sm">
          {c.example.map((e) => (
            <li key={e.before} className="flex flex-wrap items-center gap-2">
              <bdi className="rounded border border-line px-2 py-0.5 whitespace-pre text-muted">{e.before}</bdi>
              <span className="text-muted">←</span>
              <bdi className="rounded border border-accent/40 bg-accent-soft px-2 py-0.5 font-medium">{e.after}</bdi>
            </li>
          ))}
        </ul>
      )}

      {c.note && (
        <p className="mt-3 rounded-md bg-sunken px-4 py-2.5 text-sm leading-7">
          <strong className="font-semibold">توضيح: </strong>
          <Rich text={c.note} />
        </p>
      )}

      <p className="mt-2 text-xs text-muted">
        الموضوع: <bdi>{topics.find((t) => t.id === c.topic)?.label}</bdi>
      </p>
    </article>
  );
}

export function LectureDoc({ lecture }: { lecture: Lecture }) {
  const list = commands.filter((c) => c.lecture === lecture.id);
  const files = courseFiles.filter((f) => f.lectures.includes(lecture.id));
  return (
    <section className="print-page">
      <p className="text-sm font-semibold text-accent">{lecture.name}</p>
      <h1 className="mt-1 text-2xl font-bold text-balance">{lecture.title}</h1>
      <p className="mt-2 text-muted">{lecture.summary}</p>
      <p className="mt-1 text-muted">{lecture.dataset}</p>
      {files.length > 0 && (
        <div className="mt-4 rounded-md border border-line px-4 py-3 text-sm">
          <p className="font-semibold">ملفات المحاضرة (موجودة في صفحة الملفات على الموقع)</p>
          <ul className="mt-1 space-y-0.5 text-muted">
            {files.map((f) => (
              <li key={f.id}>
                {f.title}: <bdi dir="ltr">{f.name}</bdi>
              </li>
            ))}
          </ul>
        </div>
      )}
      <h2 className="mt-6 mb-1 font-semibold">الخطوات بالترتيب ({list.length})</h2>
      <div>
        {list.map((c, i) => (
          <PrintCommand key={c.id} command={c} index={i + 1} />
        ))}
      </div>
    </section>
  );
}

/** عنوان صغير فوق كل جزء في ملف الموقع كله */
export function PartLabel({ children }: { children: React.ReactNode }) {
  return <p className="mb-1 text-sm font-semibold text-accent">{children}</p>;
}
