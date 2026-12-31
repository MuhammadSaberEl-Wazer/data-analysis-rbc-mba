import type { Metadata } from "next";
import ChartsPage from "@/app/charts/page";
import PowerBIPage from "@/app/power-bi/page";
import ShortcutsPage from "@/app/shortcuts/page";
import ToolsPage from "@/app/tools/page";
import { LectureDoc, PartLabel } from "@/components/print-doc";
import { lectures } from "@/lib/data";
import { author, credits, siteName } from "@/lib/site";

export const metadata: Metadata = {
  title: "نسخة الطباعة",
  robots: { index: false },
};

const parts = [
  { id: "tools", label: "خطوات التحليل والأدوات" },
  ...lectures.map((l) => ({ id: `lecture-${l.id}`, label: `${l.name}: ${l.title}` })),
  { id: "power-bi", label: "Power BI" },
  { id: "shortcuts", label: "الاختصارات والمعادلات" },
  { id: "charts", label: "الرسوم البيانية" },
];

const updated = new Intl.DateTimeFormat("ar-EG", { day: "numeric", month: "long", year: "numeric" }).format(new Date());

/** الموقع كله في صفحة واحدة، والسكريبت بيحولها لـ PDF */
export default function PrintAll() {
  return (
    <div className="print-doc">
      <section className="print-page flex min-h-[85vh] flex-col justify-center">
        <p className="font-semibold text-accent">مادة تحليل البيانات: د. هبة الله حسن، RB College</p>
        <h1 className="mt-2 text-4xl font-bold">{siteName}</h1>
        <p className="mt-3 max-w-prose text-lg text-muted">
          أوامر Excel وPower BI خطوة بخطوة، مرتبة حسب المحاضرة.
        </p>
        <div className="mt-6 max-w-prose rounded-md border border-line px-4 py-3 leading-7">
          <p>{credits.course}</p>
          <p>{credits.notes}</p>
        </div>
        <h2 className="mt-10 mb-3 font-semibold">المحتوى</h2>
        <ol className="space-y-1.5">
          {parts.map((p, i) => (
            <li key={p.id} className="flex gap-3">
              <span className="w-6 shrink-0 font-semibold text-accent tabular-nums">{i + 1}</span>
              <a href={`#${p.id}`}>{p.label}</a>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-sm text-muted">
          آخر تحديث: {updated}. إعداد {author.name}.
        </p>
      </section>

      <section id="tools" className="print-page">
        <ToolsPage />
      </section>

      {lectures.map((l) => (
        <div key={l.id} id={`lecture-${l.id}`}>
          <LectureDoc lecture={l} />
        </div>
      ))}

      <section id="power-bi" className="print-page">
        <PartLabel>مرجع</PartLabel>
        <PowerBIPage />
      </section>

      <section id="shortcuts" className="print-page">
        <ShortcutsPage />
      </section>

      <section id="charts" className="print-page">
        <ChartsPage />
      </section>
    </div>
  );
}
