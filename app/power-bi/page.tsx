import type { Metadata } from "next";
import Link from "next/link";
import { commands, lectures } from "@/lib/data";
import { desktopStages, etl, fromExcel, products, queryFeatures } from "@/lib/power-bi";

export const metadata: Metadata = {
  title: "Power BI",
  description: "شرح مرجعي لـ Power BI: البرامج التلاتة، ومراحل الشغل في Power BI Desktop، وPower Query، وأول خطوات في البرنامج.",
};

const firstSteps = commands.filter((c) => c.topic === "powerbi");

function En({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <bdi dir="ltr" className={className}>
      {children}
    </bdi>
  );
}

function H2({ id, children, sub }: { id: string; children: React.ReactNode; sub?: string }) {
  return (
    <>
      <h2 id={id} className={`text-lg font-semibold ${sub ? "mb-1" : "mb-4"}`}>
        {children}
      </h2>
      {sub && <p className="mb-4 text-muted">{sub}</p>}
    </>
  );
}

export default function PowerBIPage() {
  return (
    <div className="max-w-4xl">
      <h1 className="text-2xl font-bold sm:text-3xl">Power BI</h1>
      <p className="mt-1 mb-10 max-w-prose text-muted">
        أداة من Microsoft لتحليل البيانات وتحويلها لتقارير ولوحات تفاعلية بتساعد في اتخاذ القرار. بتتميز عن Excel إن
        العرض فيها أسهل وأسرع. الصفحة دي مرجع، وهتكبر مع كل جزء جديد يتشرح.
      </p>

      <section aria-labelledby="products">
        <H2 id="products" sub="Power BI مش برنامج واحد، دي مجموعة أدوات، كل واحدة ليها دور.">
          1. البرامج التلاتة
        </H2>
        <ul className="grid gap-3 sm:grid-cols-3">
          {products.map((p) => (
            <li key={p.name} className="flex flex-col rounded-lg border border-line bg-surface p-4">
              <En className="font-semibold">{p.name}</En>
              <En className="text-sm text-muted">{p.role}</En>
              <p className="mt-2 text-[0.9375rem]">{p.does}</p>
              <p className="mt-auto pt-3">
                <span className="inline-block rounded-md bg-accent-soft px-2 py-1 text-sm font-medium text-accent">
                  {p.price}
                </span>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="desktop" className="mt-12">
        <H2 id="desktop" sub="الشغل على البرنامج بيعدّي على 4 مراحل أساسية.">
          2. مراحل الشغل في <En>Power BI Desktop</En>
        </H2>
        <ol className="grid gap-3 sm:grid-cols-2">
          {desktopStages.map((s, i) => (
            <li key={s.name} className="flex gap-3 rounded-lg border border-line bg-surface p-4">
              <span
                aria-hidden
                className="grid size-8 shrink-0 place-items-center rounded-full bg-accent text-sm font-bold text-on-accent"
              >
                {i + 1}
              </span>
              <div className="min-w-0">
                <En className="block font-semibold">{s.name}</En>
                <En className="block text-sm text-muted">{s.tag}</En>
                <p className="mt-1.5 text-[0.9375rem]">{s.does}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="query" className="mt-12">
        <H2
          id="query"
          sub="أداة متخصصة في استخراج البيانات وتنظيفها وتحويلها وتجهيزها للتحليل. موجودة في Power BI، وفي Excel كمان."
        >
          3. <En>Power Query</En>
        </H2>
        <h3 className="mb-2 font-semibold">
          أداة <En>ETL</En>: <En className="font-normal text-muted">Extract, Transform, Load</En>
        </h3>
        <ol className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-surface">
          {etl.map((e) => (
            <li key={e.letter} className="flex items-baseline gap-4 px-4 py-3">
              <span aria-hidden className="w-6 shrink-0 text-xl font-bold text-accent">
                {e.letter}
              </span>
              <div className="min-w-0">
                <p className="font-semibold">
                  <En>{e.name}</En> <span className="font-normal text-muted">({e.ar})</span>
                </p>
                <p className="text-[0.9375rem]">{e.does}</p>
              </div>
            </li>
          ))}
        </ol>

        <h3 className="mt-6 mb-2 font-semibold">
          أهم المميزات <En className="font-normal text-muted">Key Features</En>
        </h3>
        <dl className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-surface">
          {queryFeatures.map((f) => (
            <div key={f.name} className="grid gap-1 px-4 py-3 sm:grid-cols-[13rem_1fr] sm:gap-4">
              <dt>
                <En className="block font-semibold">{f.name}</En>
                <span className="text-sm text-muted">{f.ar}</span>
              </dt>
              <dd className="text-[0.9375rem]">{f.does}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="excel" className="mt-12">
        <H2 id="excel" sub="اللي اتعلمناه في Excel مش هيضيع، أغلبه ليه مقابل مباشر.">
          4. من Excel لـ Power BI
        </H2>
        <div className="overflow-x-auto rounded-lg border border-line bg-surface">
          <table className="w-full text-start text-[0.9375rem]">
            <thead className="bg-sunken text-sm text-muted">
              <tr>
                <th scope="col" className="px-4 py-2 text-start font-medium">
                  في Excel
                </th>
                <th scope="col" className="px-4 py-2 text-start font-medium">
                  في Power BI
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {fromExcel.map((r) => (
                <tr key={r.excel}>
                  <td className="px-4 py-2.5">
                    <Link href={`/#${r.from}`} className="underline-offset-4 hover:text-accent hover:underline">
                      {r.excel}
                    </Link>
                  </td>
                  <td className="px-4 py-2.5">{r.pbi}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="steps" className="mt-12">
        <H2 id="steps" sub="الخطوات العملية اللي اتشرحت لحد دلوقتي في المحاضرات. اضغط على أي خطوة تفتحها كاملة.">
          5. الخطوات في البرنامج
        </H2>
        <ol className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-surface">
          {firstSteps.map((c, i) => (
            <li key={c.id}>
              <Link href={`/#${c.id}`} className="flex items-baseline gap-3 px-4 py-3 hover:bg-sunken">
                <span className="text-sm text-muted">{i + 1}.</span>
                <span>
                  <span className="block font-medium">{c.title}</span>
                  <span className="block text-sm text-muted">{c.goal}</span>
                  <span className="text-xs text-muted">{lectures.find((l) => l.id === c.lecture)?.name}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
