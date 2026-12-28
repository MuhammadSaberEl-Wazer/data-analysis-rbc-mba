import type { Metadata } from "next";
import Link from "next/link";
import { lectures } from "@/lib/data";
import { analysisChoice, stages, toolGroups, tools, visualLevels } from "@/lib/tools";

export const metadata: Metadata = {
  title: "خطوات التحليل والأدوات",
  description: "إحنا بنعمل إيه في كل خطوة من خطوات تحليل البيانات، وبنستخدم أنهي أداة، وتعريف مبسّط لكل أداة.",
};

const lectureName = (id: number) => lectures.find((l) => l.id === id)?.name.replace("المحاضرة ", "") ?? String(id);

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <bdi dir="ltr" className="rounded bg-sunken px-1.5 py-0.5 text-sm font-medium">
      {children}
    </bdi>
  );
}

function LectureLinks({ ids }: { ids: number[] }) {
  return (
    <span className="text-sm text-muted">
      {ids.length > 1 ? "المحاضرات: " : "المحاضرة "}
      {ids.map((id, i) => (
        <span key={id}>
          {i > 0 && "، "}
          <Link href={`/lectures/${id}`} className="underline-offset-4 hover:text-accent hover:underline">
            {lectureName(id)}
          </Link>
        </span>
      ))}
    </span>
  );
}

export default function ToolsPage() {
  return (
    <div className="max-w-4xl">
      <h1 className="text-2xl font-bold sm:text-3xl">خطوات التحليل والأدوات</h1>
      <p className="mt-1 mb-10 max-w-prose text-muted">
        الصورة الكبيرة: إحنا بنعمل إيه في كل خطوة، وبنستخدم أنهي أداة. وتحت، تعريف مبسّط لكل أداة ولينك لخطواتها.
      </p>

      <section aria-labelledby="stages">
        <h2 id="stages" className="mb-4 text-lg font-semibold">
          إحنا بنعمل إيه؟
        </h2>
        <ol className="grid gap-3 sm:grid-cols-2">
          {stages.map((s, i) => (
            <li key={s.id} className="flex gap-3 rounded-lg border border-line bg-surface p-4">
              <span
                aria-hidden
                className="grid size-8 shrink-0 place-items-center rounded-full bg-accent text-sm font-bold text-on-accent"
              >
                {i + 1}
              </span>
              <div className="min-w-0 space-y-1.5">
                <h3 className="font-semibold">
                  {s.name}{" "}
                  <bdi dir="ltr" className="text-sm font-normal text-muted">
                    {s.en}
                  </bdi>
                </h3>
                <p className="text-[0.9375rem]">{s.does}</p>
                {s.tools.length > 0 && (
                  <p className="flex flex-wrap gap-1.5">
                    {s.tools.map((t) => (
                      <Chip key={t}>{t}</Chip>
                    ))}
                  </p>
                )}
                <LectureLinks ids={s.lectures} />
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="analysis" className="mt-12">
        <h2 id="analysis" className="mb-1 text-lg font-semibold">
          التحليل: أنهي أداة؟
        </h2>
        <p className="mb-4 text-muted">على حسب البيانات متقسمة إزاي.</p>
        <ul className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-surface">
          {analysisChoice.map((a) => (
            <li key={a.tool} className="grid gap-1 px-4 py-3 sm:grid-cols-[10rem_9rem_1fr] sm:items-baseline sm:gap-4">
              <span className="font-medium">{a.data}</span>
              <Link href={`/#${a.from}`} className="w-fit font-semibold text-accent underline-offset-4 hover:underline">
                <bdi dir="ltr">{a.tool}</bdi>
              </Link>
              <span className="text-[0.9375rem] text-muted">{a.why}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="visual" className="mt-12">
        <h2 id="visual" className="mb-1 text-lg font-semibold">
          العرض: من ثابت لمتغيّر بالكامل
        </h2>
        <p className="mb-4 text-muted">كل مستوى بيبني على اللي قبله.</p>
        <ol className="grid gap-3 sm:grid-cols-3">
          {visualLevels.map((v, i) => (
            <li key={v.level} className="rounded-lg border border-line bg-surface p-4">
              <p className="text-sm text-muted">المستوى {i + 1}</p>
              <Link href={`/#${v.from}`} className="font-semibold underline-offset-4 hover:text-accent hover:underline">
                {v.level}
              </Link>
              <p className="mt-1 text-[0.9375rem]">{v.how}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="glossary" className="mt-12">
        <h2 id="glossary" className="mb-4 text-lg font-semibold">
          تعريف كل أداة
        </h2>
        <div className="space-y-8">
          {toolGroups.map((g) => (
            <div key={g.id}>
              <h3 className="mb-2 font-semibold text-muted">{g.label}</h3>
              <dl className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-surface">
                {tools
                  .filter((t) => t.group === g.id)
                  .map((t) => (
                    <div key={t.name} className="grid gap-1 px-4 py-3 sm:grid-cols-[11rem_1fr] sm:gap-4">
                      <dt className="font-semibold">
                        <bdi dir="ltr">{t.name}</bdi>
                      </dt>
                      <dd className="space-y-1">
                        <p className="text-[0.9375rem]">{t.what}</p>
                        {(t.lecture || t.from || t.href) && (
                          <p className="flex flex-wrap gap-x-4 text-sm text-muted">
                            {t.lecture && <LectureLinks ids={[t.lecture]} />}
                            {t.from && (
                              <Link href={`/#${t.from}`} className="underline-offset-4 hover:text-accent hover:underline">
                                الخطوات
                              </Link>
                            )}
                            {t.href && (
                              <Link href={t.href} className="underline-offset-4 hover:text-accent hover:underline">
                                الشرح
                              </Link>
                            )}
                          </p>
                        )}
                      </dd>
                    </div>
                  ))}
              </dl>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
