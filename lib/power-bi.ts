/**
 * صفحة Power BI: شرح مرجعي من ملاحظات المحاضرة السادسة والسابعة.
 * لما يتشرح جزء جديد من Power BI زوّده هنا، وزوّد خطواته كأوامر في lib/data.ts بموضوع "powerbi".
 */

export const products: { name: string; role: string; does: string; price: string }[] = [
  {
    name: "Power BI Desktop",
    role: "Data Analysis & Visualization",
    does: "برنامج على الكمبيوتر لتحليل البيانات وإنشاء التقارير والرسوم البيانية. ده اللي بنشتغل عليه.",
    price: "مجاني",
  },
  {
    name: "Power BI Service",
    role: "Sharing",
    does: "منصة على الإنترنت (Cloud) لنشر التقارير ومشاركتها مع غيرك.",
    price: "مجاني للاستخدام الفردي، وغالبًا مدفوع للمشاركة والتعاون",
  },
  {
    name: "Power BI Mobile",
    role: "Viewing",
    does: "تطبيق على الموبايل لعرض التقارير ومتابعتها.",
    price: "مجاني، بس الوصول للتقارير على حسب الترخيص والصلاحيات",
  },
];

export const desktopStages: { name: string; tag: string; does: string }[] = [
  {
    name: "Get Data",
    tag: "Different Data Sources, Big Data",
    does: "استيراد البيانات من مصادر مختلفة، زي Excel وقواعد البيانات والويب.",
  },
  {
    name: "Transform Data",
    tag: "Power Query",
    does: "تنظيف البيانات ومعالجتها وتنظيمها، عشان تبقى جاهزة للتحليل.",
  },
  {
    name: "Build Report",
    tag: "Data Analysis & Visualization",
    does: "تحليل البيانات وعمل التقارير والرسوم التفاعلية لفهم النتائج.",
  },
  {
    name: "Publish Report",
    tag: "Power BI Service",
    does: "نشر التقرير على المنصة وإتاحته للمستخدمين حسب صلاحياتهم.",
  },
];

export const etl: { letter: string; name: string; ar: string; does: string }[] = [
  { letter: "E", name: "Extract", ar: "الاستخراج", does: "جلب البيانات من مصادرها المختلفة." },
  { letter: "T", name: "Transform", ar: "التحويل", does: "تنظيف البيانات وتعديلها ودمجها وتنظيمها." },
  { letter: "L", name: "Load", ar: "التحميل", does: "تحميل البيانات بعد معالجتها للـ Data Model، عشان تستخدمها في التحليل." },
];

export const queryFeatures: { name: string; ar: string; does: string }[] = [
  {
    name: "Different Data Sources",
    ar: "مصادر بيانات كتير",
    does: "تتصل بمصادر مختلفة، زي Excel وSQL Server والويب وغيرهم.",
  },
  {
    name: "Big Data",
    ar: "البيانات الضخمة",
    does: "تتعامل مع بيانات كبيرة جدًا، على حسب قدرات المصدر والجهاز.",
  },
  {
    name: "Task Automation",
    ar: "أتمتة المهام",
    does: "خطوات التنظيف بتتحفظ، وبتتعاد لوحدها لما البيانات تتحدّث، من غير ما تكرر الشغل بإيدك.",
  },
];

/** ربط اللي اتعلمناه في Excel باللي يقابله في Power BI. توضيح مضاف. */
export const fromExcel: { excel: string; pbi: string; from: string }[] = [
  { excel: "Pivot Table وPivot Chart", pbi: "Visuals في صفحة الـ Report", from: "create-pivot" },
  { excel: "Data Model وPower Pivot", pbi: "Model view: الجداول والعلاقات", from: "power-pivot-diagram" },
  { excel: "معادلات DAX وMeasures", pbi: "نفس اللغة ونفس المعادلات", from: "measure" },
  { excel: "Slicer", pbi: "Slicer visual", from: "slicer" },
  { excel: "Dashboard في شيت", pbi: "صفحة Report، وتتنشر أونلاين", from: "dashboard-sheet" },
];
