/**
 * صفحة "الأدوات": خطوات التحليل، وأنهي أداة لأنهي حالة، وتعريف كل أداة.
 * الخطوات من ملاحظات المحاضرة السادسة. التعريفات مبسّطة ومضافة من عندنا.
 * from = id أمر في lib/data.ts يتفتح من اللينك.
 */

export type Stage = {
  id: string;
  name: string;
  en: string;
  does: string;
  tools: string[];
  lectures: number[];
};

export const stages: Stage[] = [
  {
    id: "questions",
    name: "الأسئلة",
    en: "Questions",
    does: "إيه المطلوب بالظبط؟ السؤال بيحدد إنت محتاج أنهي أعمدة، وهتلخصها إزاي.",
    tools: [],
    lectures: [4],
  },
  {
    id: "collection",
    name: "جمع البيانات",
    en: "Collection",
    does: "تبدأ تجيب البيانات: شيت واحد، أو كذا شيت، أو كذا ملف.",
    tools: ["Power Pivot"],
    lectures: [5],
  },
  {
    id: "exploring",
    name: "استكشاف البيانات",
    en: "Exploring",
    does: "البيانات معتمدة؟ نضيفة؟ فيها تكرار أو خانات فاضية أو كتابة مش موحدة؟",
    tools: [],
    lectures: [1, 3],
  },
  {
    id: "cleaning",
    name: "تنظيف البيانات",
    en: "Data Cleaning",
    does: "لو محتاجة بس: حذف التكرار، وتوحيد الكتابة، وتظبيط الأرقام والتواريخ.",
    tools: ["Table", "Remove Duplicates", "Find & Replace", "Power Query"],
    lectures: [1, 2, 3, 7],
  },
  {
    id: "analysis",
    name: "التحليل",
    en: "Analysis",
    does: "إجابة الأسئلة. الأداة بتتحدد على حسب البيانات متقسمة إزاي (الجدول اللي تحت).",
    tools: ["Pivot Table", "Data Model", "Power Pivot"],
    lectures: [2, 4, 5, 6],
  },
  {
    id: "visualizing",
    name: "العرض",
    en: "Visualizing",
    does: "تحويل الإجابات لرسوم وDashboard، من رسم ثابت لتقرير بيتغير مع كل اختيار.",
    tools: ["Pivot Chart", "Slicer", "Report Connections", "Dashboard", "Power BI"],
    lectures: [3, 4, 6, 7],
  },
];

export const analysisChoice: { data: string; tool: string; why: string; from: string }[] = [
  {
    data: "جدول واحد",
    tool: "Pivot Table",
    why: "بيلخص جدول واحد بس، ومش محتاج أي تجهيز غير إن البيانات تبقى جدول.",
    from: "create-pivot",
  },
  {
    data: "كذا جدول في نفس الملف",
    tool: "Data Model",
    why: "بيخلي الـ Pivot يشوف كل الجداول مع بعض، بعد ما تربطها بعمود مشترك.",
    from: "model-pivot",
  },
  {
    data: "كذا ملف منفصل",
    tool: "Power Pivot",
    why: "بيسحب البيانات من الملفات لملف واحد ويربطها، وتقدر تحسب فيه أعمدة وMeasures.",
    from: "power-pivot-import",
  },
];

export const visualLevels: { level: string; how: string; from: string }[] = [
  { level: "ثابت (Static)", how: "رسم بياني لوحده، بيعرض إجابة واحدة.", from: "pivot-chart" },
  { level: "متغيّر (Dynamic)", how: "رسم ومعاه Slicer أو Timeline، فتفلتر وهو بيتغير.", from: "slicer" },
  {
    level: "متغيّر بالكامل",
    how: "كل الرسوم مربوطة بنفس الـ Slicers بـ Report Connections، فاختيار واحد بيغيّر الـ Dashboard كله.",
    from: "report-connections",
  },
];

export type Tool = {
  name: string;
  group: "excel" | "pivot" | "visual" | "model" | "pbi";
  what: string;
  lecture?: number;
  from?: string;
  /** صفحة شرح داخل الموقع */
  href?: string;
};

export const toolGroups: { id: Tool["group"]; label: string }[] = [
  { id: "excel", label: "تجهيز البيانات في Excel" },
  { id: "pivot", label: "التلخيص" },
  { id: "visual", label: "العرض والتفاعل" },
  { id: "model", label: "ربط الجداول والحسابات" },
  { id: "pbi", label: "Power BI" },
];

export const tools: Tool[] = [
  {
    name: "Excel",
    group: "excel",
    what: "البرنامج اللي بنشتغل عليه في كل حاجة لحد دلوقتي. البيانات في صفوف وأعمدة، وكل الأدوات اللي تحت جواه.",
    lecture: 1,
    from: "install",
  },
  {
    name: "Table",
    group: "excel",
    what: "تحويل البيانات لجدول بـ Ctrl+T. الجدول ليه اسم، وبيكبر لوحده لما تزود صفوف، وأغلب الأدوات بتشتغل عليه أحسن من الخلايا العادية.",
    lecture: 2,
    from: "working-sheet",
  },
  {
    name: "Remove Duplicates",
    group: "excel",
    what: "حذف الصفوف المتكررة، عشان نفس العملية ما تتحسبش مرتين.",
    lecture: 2,
    from: "remove-duplicates",
  },
  {
    name: "Find & Replace",
    group: "excel",
    what: "تغيير كلمة بكلمة في كل البيانات مرة واحدة، زي تغيير كل M لـ Male في عمود النوع.",
    lecture: 3,
    from: "find-replace",
  },
  {
    name: "Pivot Table",
    group: "pivot",
    what: "تلخيص آلاف الصفوف في جدول صغير: مجموع أو عدد أو متوسط، مقسّم على أي عمود. أهم أداة في الكورس.",
    lecture: 2,
    from: "create-pivot",
  },
  {
    name: "Pivot Chart",
    group: "visual",
    what: "رسم بياني مربوط بالـ Pivot، فبيتغير معاه لما تفلتر أو تعمل Refresh.",
    lecture: 3,
    from: "pivot-chart",
  },
  {
    name: "Slicer",
    group: "visual",
    what: "أزرار فلترة ظاهرة على الشيت. تضغط على قيمة، والـ Pivot والرسم يتفلتروا عليها.",
    lecture: 3,
    from: "slicer",
  },
  {
    name: "Timeline",
    group: "visual",
    what: "زي الـ Slicer، بس للتواريخ: تختار سنة أو شهور بالسحب.",
    lecture: 3,
    from: "timeline",
  },
  {
    name: "Report Connections",
    group: "visual",
    what: "ربط Slicer واحد بأكتر من Pivot، عشان كل الرسوم تتفلتر مع بعض.",
    lecture: 4,
    from: "report-connections",
  },
  {
    name: "Dashboard",
    group: "visual",
    what: "شيت واحد بيجمع الرسوم والـ Slicers، وبيجاوب كل الأسئلة في نظرة واحدة.",
    lecture: 4,
    from: "dashboard-sheet",
  },
  {
    name: "Data Model",
    group: "model",
    what: "مكان جوه ملف Excel بيحط فيه كذا جدول مربوطين ببعض، فالـ Pivot يقدر يلخص منهم كلهم مع بعض.",
    lecture: 5,
    from: "model-pivot",
  },
  {
    name: "Relationships",
    group: "model",
    what: "الربط بين جدولين بعمود مشترك: المفتاح الأساسي في جدول (ما بيتكررش)، والأجنبي في التاني (بيتكرر).",
    lecture: 5,
    from: "relationships",
  },
  {
    name: "Power Pivot",
    group: "model",
    what: "إضافة في Excel بتفتح الـ Data Model في نافذة لوحدها: تستورد ملفات، وتربط بالسحب، وتحسب أعمدة وMeasures.",
    lecture: 5,
    from: "power-pivot-enable",
  },
  {
    name: "DAX",
    group: "model",
    what: "لغة المعادلات في Power Pivot (وPower BI). شبه معادلات Excel، بس بتتعامل مع أعمدة وجداول كاملة، زي RELATED وSUM.",
    lecture: 6,
    from: "calc-revenue",
  },
  {
    name: "Measure",
    group: "model",
    what: "رقم محسوب واحد، زي إجمالي الربح، بيتحسب من جديد مع أي فلتر أو Slicer.",
    lecture: 6,
    from: "measure",
  },
  {
    name: "KPI",
    group: "model",
    what: "مؤشر أداء: بيقارن Measure بهدف، ويدّي كل صف علامة أخضر أو أصفر أو أحمر.",
    lecture: 6,
    from: "kpi",
  },
  {
    name: "Power BI",
    group: "pbi",
    what: "مجموعة أدوات من Microsoft لتحليل البيانات وتحويلها لتقارير ولوحات تفاعلية. بتتميز عن Excel إن العرض أسهل وأسرع.",
    lecture: 6,
    from: "pbi-start",
    href: "/power-bi",
  },
  {
    name: "Power BI Desktop",
    group: "pbi",
    what: "البرنامج اللي بنحلل فيه ونعمل التقارير على الكمبيوتر. مجاني.",
    lecture: 6,
    href: "/power-bi#desktop",
  },
  {
    name: "Power BI Service",
    group: "pbi",
    what: "منصة على الإنترنت لنشر التقارير ومشاركتها مع غيرك.",
    href: "/power-bi#products",
  },
  {
    name: "Power Query",
    group: "pbi",
    what: "أداة ETL: بتجيب البيانات وتنظفها وتجهزها، وخطواتها بتتحفظ وتتعاد لوحدها لما البيانات تتحدّث. موجودة في Power BI وExcel.",
    lecture: 7,
    from: "pbi-applied-steps",
    href: "/power-bi#query",
  },
];
