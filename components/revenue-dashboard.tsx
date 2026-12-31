"use client";

import { useState } from "react";
import { revenue } from "@/lib/chart-data";
import { BarList, ColumnChart, compactMoney, money } from "./charts";

const countries = [...new Set(revenue.map((r) => r[0]))];
const years = [...new Set(revenue.map((r) => r[1]))].sort();
const categories = ["Bikes", "Accessories", "Clothing"];

/** في ملف المحاضرة، السنتين دول فيهم يناير ليوليو بس */
const partialYears = [2014, 2016];

/** قايمة فاضية معناها "الكل"، زي Slicer من غير اختيار */
export function RevenueDashboard() {
  const [cats, setCats] = useState<string[]>([]);
  const [places, setPlaces] = useState<string[]>([]);
  const [span, setSpan] = useState<number[]>([]);

  const rows = revenue.filter(
    ([country, year, category]) =>
      (!cats.length || cats.includes(category)) &&
      (!places.length || places.includes(country)) &&
      (!span.length || span.includes(year)),
  );
  const sum = (list: typeof revenue) => list.reduce((total, r) => total + r[3], 0);
  const total = sum(rows);
  const shownYears = years.filter((y) => !span.length || span.includes(y));
  const partial = shownYears.filter((y) => partialYears.includes(y));
  const byCountry = countries
    .filter((c) => !places.length || places.includes(c))
    .map((c) => ({ label: c, value: sum(rows.filter((r) => r[0] === c)) }))
    .sort((a, b) => b.value - a.value);

  return (
    <div className="rounded-lg border border-line bg-surface">
      <div className="no-print grid gap-5 border-b border-line p-4 sm:p-5 lg:grid-cols-3">
        <Slicer title="Product_Category" options={categories} selected={cats} onChange={setCats} />
        <Slicer title="Country" options={countries} selected={places} onChange={setPlaces} />
        <Slicer title="Year" options={years} selected={span} onChange={setSpan} />
      </div>

      <div className="p-4 sm:p-5">
        <p className="text-sm text-muted">
          إجمالي الإيراد <bdi>(Sum of Revenue)</bdi>
        </p>
        <p className="text-4xl font-semibold sm:text-5xl" aria-live="polite">
          <bdi>{money(total)}</bdi>
        </p>

        {total === 0 ? (
          <p className="mt-6 rounded-md bg-sunken px-4 py-3 text-sm">
            مفيش مبيعات للاختيارات دي. الإكسسوارات والملابس بدأت في الملف من 2013.
          </p>
        ) : (
          <div className="mt-8 grid gap-10 lg:grid-cols-2">
            <div className="min-w-0">
              <h3 className="font-semibold">الإيراد حسب السنة</h3>
              {partial.length > 0 && (
                <p className="text-sm text-muted">
                  {partial.join(" و")}: من يناير ليوليو بس، فما تتقارنش بسنة كاملة.
                </p>
              )}
              <ColumnChart
                rowTitle="السنة"
                series={[{ key: "v", label: "الإيراد", color: 1 }]}
                format={money}
                axisFormat={compactMoney}
                rows={shownYears.map((y) => ({
                  label: String(y),
                  values: { v: sum(rows.filter((r) => r[1] === y)) },
                  detail: partialYears.includes(y) ? "من يناير ليوليو بس" : undefined,
                }))}
              />
            </div>
            <div className="min-w-0">
              <h3 className="mb-6 font-semibold">الإيراد حسب الدولة</h3>
              <BarList rows={byCountry} format={compactMoney} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Slicer<T extends string | number>({
  title,
  options,
  selected,
  onChange,
}: {
  title: string;
  options: T[];
  selected: T[];
  onChange: (v: T[]) => void;
}) {
  return (
    <div role="group" aria-label={title}>
      <div className="flex min-h-9 items-center justify-between gap-2">
        <bdi className="text-sm font-semibold">{title}</bdi>
        {selected.length > 0 && (
          <button
            type="button"
            onClick={() => onChange([])}
            className="min-h-9 text-sm font-medium text-accent underline-offset-4 hover:underline"
          >
            عرض الكل
          </button>
        )}
      </div>
      <div className="mt-1 flex flex-wrap gap-1.5">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            aria-pressed={selected.includes(o)}
            onClick={() => onChange(selected.includes(o) ? selected.filter((x) => x !== o) : [...selected, o])}
            className="min-h-10 rounded-md border border-line px-3 text-sm font-medium hover:border-line-strong aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent"
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}
