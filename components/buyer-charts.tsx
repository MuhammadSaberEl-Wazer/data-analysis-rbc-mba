"use client";

import { ageGroups, commute, incomeByMarital } from "@/lib/chart-data";
import { ColumnChart, compactMoney, count, money, type Series } from "./charts";

const series: Series[] = [
  { key: "yes", label: "اشترى", color: 1 },
  { key: "no", label: "ما اشتراش", color: 2 },
];

type Pair = { label: string; yes: number; no: number };
const withRate = (rows: Pair[]) =>
  rows.map(({ label, yes, no }) => ({
    label,
    values: { yes, no },
    detail: `نسبة الشراء ${Math.round((yes / (yes + no)) * 100)}%`,
  }));

export function BuyerCharts() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel
        title="متوسط الدخل والشراء، حسب الحالة الاجتماعية"
        finding="اللي اشتروا متوسط دخلهم أعلى، سواء متزوجين أو عُزّاب."
      >
        <ColumnChart
          rowTitle="الحالة"
          series={series}
          format={money}
          axisFormat={compactMoney}
          rows={incomeByMarital.map(({ label, yes, no }) => ({ label, values: { yes, no } }))}
        />
      </Panel>
      <Panel
        title="الفئة العمرية والشراء (عدد العملاء)"
        finding="فئة Adults هي الأعلى: 53% منهم اشتروا، مقابل 32% من فئة Seniors."
      >
        <ColumnChart rowTitle="الفئة" series={series} format={count} rows={withRate(ageGroups)} />
      </Panel>
      <Panel
        wide
        title="مسافة المشوار اليومي والشراء (عدد العملاء)"
        finding="اللي مشوارهم أطول من 10 ميل هم الأقل شراءً: 30% منهم اشتروا، مقابل 55% من اللي مشوارهم ميل أو أقل."
      >
        <ColumnChart
          rowTitle="المسافة بالميل"
          axisTitle="المسافة بالميل"
          series={series}
          format={count}
          rows={withRate(commute)}
        />
      </Panel>
    </div>
  );
}

function Panel({
  title,
  finding,
  wide,
  children,
}: {
  title: string;
  finding: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className={`min-w-0 rounded-lg border border-line bg-surface p-4 sm:p-5 ${wide ? "lg:col-span-2" : ""}`}>
      <h3 className="font-semibold">{title}</h3>
      <p className="mt-1 mb-4 text-sm text-muted">{finding}</p>
      {children}
    </section>
  );
}
