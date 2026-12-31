"use client";

import { useState } from "react";

export type Series = { key: string; label: string; color: 1 | 2 };
export type Row = { label: string; values: Record<string, number>; detail?: string };

const fill = { 1: "bg-series-1", 2: "bg-series-2" } as const;
const full = new Intl.NumberFormat("en-US");
const compact = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 });

export const money = (n: number) => `$${full.format(n)}`;
export const compactMoney = (n: number) => `$${compact.format(n)}`;
export const count = (n: number) => full.format(n);

function niceScale(max: number) {
  if (max <= 0) return { top: 1, ticks: [0, 1] };
  const raw = max / 4;
  const pow = 10 ** Math.floor(Math.log10(raw));
  const step = ([1, 2, 2.5, 5, 10].find((m) => m * pow >= raw) ?? 10) * pow;
  const n = Math.ceil(max / step);
  return { top: n * step, ticks: Array.from({ length: n + 1 }, (_, i) => i * step) };
}

type ColumnChartProps = {
  rows: Row[];
  series: Series[];
  format: (n: number) => string;
  axisFormat?: (n: number) => string;
  axisTitle?: string;
  rowTitle: string;
};

/** رسم أعمدة، لسلسلة واحدة أو أكتر */
export function ColumnChart({ rows, series, format, axisFormat = format, axisTitle, rowTitle }: ColumnChartProps) {
  const [active, setActive] = useState<number | null>(null);
  const { top, ticks } = niceScale(Math.max(...rows.flatMap((r) => series.map((s) => r.values[s.key]))));
  const tipSide = (i: number) =>
    rows.length === 1 || (i > 0 && i < rows.length - 1)
      ? "left-1/2 -translate-x-1/2"
      : i === 0
        ? "left-0"
        : "right-0";

  return (
    <figure>
      {series.length > 1 && (
        <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
          {series.map((s) => (
            <li key={s.key} className="flex items-center gap-2">
              <span className={`size-3 rounded-sm ${fill[s.color]}`} aria-hidden />
              {s.label}
            </li>
          ))}
        </ul>
      )}
      <div dir="ltr" className="flex gap-2 pt-6">
        <div className="relative h-56 w-11 shrink-0 text-xs text-muted tabular-nums" aria-hidden>
          {ticks.map((t) => (
            <span
              key={t}
              className="absolute right-0 translate-y-1/2 leading-none"
              style={{ bottom: `${(t / top) * 100}%` }}
            >
              {axisFormat(t)}
            </span>
          ))}
        </div>
        <div className="relative min-w-0 flex-1">
          <div className="absolute inset-x-0 top-0 h-56" aria-hidden>
            {ticks.map((t) => (
              <span
                key={t}
                className={`absolute inset-x-0 border-t ${t === 0 ? "border-line-strong" : "border-line"}`}
                style={{ bottom: `${(t / top) * 100}%` }}
              />
            ))}
          </div>
          <div className="relative flex items-start">
            {rows.map((r, i) => (
              <button
                type="button"
                key={r.label}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                onClick={() => setActive(i)}
                aria-label={[r.label, ...series.map((s) => `${s.label}: ${format(r.values[s.key])}`), r.detail]
                  .filter(Boolean)
                  .join("، ")}
                className="relative min-w-0 flex-1 cursor-default rounded-md hover:bg-ink/5"
              >
                <span className="flex h-56 items-end justify-center gap-0.5 px-1">
                  {series.map((s) => (
                    <span
                      key={s.key}
                      className={`w-full max-w-6 rounded-t ${fill[s.color]} transition-[height] duration-300 motion-reduce:transition-none`}
                      style={{ height: `${(r.values[s.key] / top) * 100}%` }}
                    />
                  ))}
                </span>
                <bdi className="mt-2 block px-0.5 pb-1 text-center text-xs leading-5 text-balance text-muted">
                  {r.label}
                </bdi>
                {active === i && (
                  <span
                    dir="rtl"
                    className={`pointer-events-none absolute bottom-[calc(100%-1.25rem)] z-20 block w-max max-w-52 rounded-md border border-line-strong bg-surface px-3 py-2 text-start text-sm shadow-lg ${tipSide(i)}`}
                  >
                    <bdi className="block font-semibold">{r.label}</bdi>
                    {series.map((s) => (
                      <span key={s.key} className="mt-1 flex items-center gap-2">
                        <span className={`size-2.5 rounded-sm ${fill[s.color]}`} />
                        <span className="text-muted">{s.label}</span>
                        <bdi className="ms-auto ps-3 font-medium tabular-nums">{format(r.values[s.key])}</bdi>
                      </span>
                    ))}
                    {r.detail && <span className="mt-1 block text-muted">{r.detail}</span>}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
      {axisTitle && <p className="mt-1 text-center text-xs text-muted">{axisTitle}</p>}
      <DataTable rows={rows} series={series} format={format} rowTitle={rowTitle} />
    </figure>
  );
}

type BarListProps = { rows: { label: string; value: number }[]; format: (n: number) => string };

/** أعمدة أفقية مرتبة، والرقم ظاهر على كل عمود */
export function BarList({ rows, format }: BarListProps) {
  const max = Math.max(...rows.map((r) => r.value), 1);
  return (
    <ul dir="ltr" className="space-y-3">
      {rows.map((r) => (
        <li key={r.label} className="grid grid-cols-[6.75rem_minmax(0,1fr)] items-center gap-3 text-sm">
          <span className="text-right text-muted">{r.label}</span>
          <span className="flex items-center gap-2">
            <span
              className="h-5 rounded-r bg-series-1 transition-[width] duration-300 motion-reduce:transition-none"
              style={{ width: `calc((100% - 4.5rem) * ${r.value / max})` }}
            />
            <span className="font-medium tabular-nums">{format(r.value)}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

function DataTable({ rows, series, format, rowTitle }: Pick<ColumnChartProps, "rows" | "series" | "format" | "rowTitle">) {
  const cell = "py-2 pe-4 text-start font-medium";
  return (
    <details className="no-print mt-3 text-sm">
      <summary className="inline-flex min-h-11 items-center font-medium text-accent underline-offset-4 hover:underline">
        عرض الأرقام في جدول
      </summary>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-line-strong text-muted">
              <th scope="col" className={cell}>
                {rowTitle}
              </th>
              {series.map((s) => (
                <th key={s.key} scope="col" className={cell}>
                  {s.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="tabular-nums">
            {rows.map((r) => (
              <tr key={r.label} className="border-b border-line">
                <th scope="row" className={cell}>
                  <bdi>{r.label}</bdi>
                </th>
                {series.map((s) => (
                  <td key={s.key} className="py-2 pe-4">
                    <bdi>{format(r.values[s.key])}</bdi>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}
