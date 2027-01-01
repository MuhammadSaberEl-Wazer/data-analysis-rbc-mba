export type Download = { href: string; bytes: number };

export type CourseFile = {
  id: string;
  name: string;
  title: string;
  /** المحاضرات اللي اشتغلنا فيها على الملف */
  lectures: number[];
  /** اللي اتعمل من "قبل" لـ "بعد" */
  done: string;
  before?: Download;
  after?: Download;
  /** لما الدرس فيه كذا ملف مع بعض */
  set?: { label: string; file: Download }[];
};

export const courseFiles: CourseFile[] = [
  {
    id: "1.1",
    name: "1.1. Data Cleaning",
    title: "تنظيف البيانات",
    lectures: [1],
    done: "الأسماء والمسافات الزيادة اتصلحت، والرواتب والتواريخ اتنسقت، في Working Sheet.",
    before: { href: "/downloads/1.1-data-cleaning-before.xlsx", bytes: 17798 },
    after: { href: "/downloads/1.1-data-cleaning-after.xlsx", bytes: 21667 },
  },
  {
    id: "1.2",
    name: "1.2. Pivot Table",
    title: "تقرير الإيرادات",
    lectures: [2, 3],
    done: "الصفوف المتكررة اتحذفت، واتعمل Revenue Report بـ Pivot Table ورسم و2 Slicer وTimeline.",
    before: { href: "/downloads/1.2-pivot-table-before.xlsx", bytes: 9350770 },
    after: { href: "/downloads/1.2-pivot-table-after.xlsx", bytes: 15610968 },
  },
  {
    id: "1.3",
    name: "1.3. Excel Dashboard",
    title: "مشتري الدراجات",
    lectures: [3, 4],
    done: "البيانات اتجهزت، واتعمل 3 جداول Pivot و3 رسوم في Analysis Sheet، قبل بناء الـ Dashboard.",
    before: { href: "/downloads/1.3-excel-dashboard-before.xlsx", bytes: 74727 },
    after: { href: "/downloads/1.3-excel-dashboard-after.xlsx", bytes: 159012 },
  },
  {
    id: "1.3-final",
    name: "1.3. Excel Dashboard After lecture",
    title: "الـ Dashboard النهائي",
    lectures: [4],
    done: "آخر نسخة من المحاضرة الرابعة: Dashboard كامل فيه 3 رسوم و3 Slicers مربوطين بيهم.",
    after: { href: "/downloads/1.3-excel-dashboard-final.xlsx", bytes: 178804 },
  },
  {
    id: "1.4",
    name: "1.4. Data Model",
    title: "ربط الجداول",
    lectures: [5],
    done: "3 شيتات: المبيعات، والفئات، وفروع كل منطقة، اتربطوا في المحاضرة الخامسة. لسه مفيش نسخة بعد الشغل.",
    before: { href: "/downloads/1.4-data-model-before.xlsx", bytes: 751748 },
  },
  {
    id: "1.5",
    name: "Power Pivot",
    title: "ملفات محل الكوكيز",
    lectures: [5, 6],
    done: "4 ملفات منفصلة: الكوكيز، والزباين، والأوردرات، وملف تقرير الأرباح اللي بنسحب فيه الباقي بـ Power Pivot.",
    set: [
      { label: "Cookie Types", file: { href: "/downloads/1.5-cookie-types.xlsx", bytes: 8127 } },
      { label: "Customers", file: { href: "/downloads/1.5-customers.xlsx", bytes: 91320 } },
      { label: "Orders", file: { href: "/downloads/1.5-orders.xlsx", bytes: 26971 } },
      { label: "Profit Report", file: { href: "/downloads/1.5-profit-report.xlsx", bytes: 7453 } },
    ],
  },
  {
    id: "1.6",
    name: "Invoices Dataset",
    title: "فواتير المبيعات",
    lectures: [6, 7],
    done: "شيت واحد اسمه Invoices: 2,155 صف و11 عمود، لـ 89 شركة في 21 دولة. بنسحبه في Power BI.",
    before: { href: "/downloads/1.6-invoices-dataset.xlsx", bytes: 131100 },
  },
];

export function fileSize(bytes: number) {
  return bytes < 1_000_000 ? `${Math.round(bytes / 1024)} KB` : `${(bytes / 1_048_576).toFixed(1)} MB`;
}
