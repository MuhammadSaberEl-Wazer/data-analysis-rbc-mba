/**
 * محتوى الموقع كله هنا.
 * لإضافة محاضرة: زوّد عنصر في lectures، وبعدها زوّد الأوامر في commands بنفس رقم المحاضرة.
 *
 * داخل النصوص:
 *   `نص`        اسم زرار أو قيمة زي ما هي مكتوبة في Excel
 *   {Ctrl+T}    اختصار كيبورد
 */

export type TopicId = "setup" | "clean" | "format" | "pivot" | "charts" | "interactive";

export const topics: { id: TopicId; label: string }[] = [
  { id: "setup", label: "التجهيز" },
  { id: "clean", label: "تنظيف البيانات" },
  { id: "format", label: "تنسيق الأرقام والتواريخ" },
  { id: "pivot", label: "Pivot Table" },
  { id: "charts", label: "الرسوم البيانية" },
  { id: "interactive", label: "تقارير تفاعلية" },
];

export type Lecture = {
  id: number;
  name: string;
  title: string;
  summary: string;
  dataset: string;
};

export const lectures: Lecture[] = [
  {
    id: 1,
    name: "المحاضرة الأولى",
    title: "المقدمة والتسطيب وتنظيف البيانات",
    summary: "تسطيب البرامج، وبعدها إصلاح الأسماء والمسافات والأرقام والتواريخ في جدول واحد.",
    dataset: "جدول رؤساء أمريكا: 45 صف فيهم أسماء ومسافات وتواريخ محتاجة تتظبط.",
  },
  {
    id: 2,
    name: "المحاضرة الثانية",
    title: "تلخيص البيانات بـ Pivot Table",
    summary: "حذف التكرار، وبناء تقرير إيرادات حسب الفئة والسنة والدولة.",
    dataset: "مبيعات دراجات: 113,036 صف قبل حذف التكرار، و112,036 بعده.",
  },
  {
    id: 3,
    name: "المحاضرة الثالثة",
    title: "الرسوم التفاعلية وتجهيز ملف الـ Dashboard",
    summary: "Pivot Chart وSlicer وTimeline، وبعدها تجهيز ملف جديد قبل التحليل.",
    dataset: "مشتري الدراجات: 1,026 صف قبل حذف التكرار، و1,000 بعده.",
  },
  {
    id: 4,
    name: "المحاضرة الرابعة",
    title: "التحليل وبناء الـ Dashboard",
    summary: "إجابة أسئلة الملف الثلاثة بـ Pivot Table ورسم لكل سؤال، وبعدها Dashboard تفاعلي يجمعهم.",
    dataset: "نفس بيانات مشتري الدراجات بعد التجهيز: 1,000 عميل، ومعاهم عمود Age Group.",
  },
];

export type Command = {
  id: string;
  lecture: number;
  topic: TopicId;
  title: string;
  /** إمتى أستخدمه */
  goal: string;
  /** الاختصار أو الأداة الأساسية، بتظهر جنب العنوان */
  keys?: string[];
  formula?: string;
  steps: string[];
  example?: { before: string; after: string }[];
  /** توضيح مضاف، مش من ملاحظات الزملاء */
  note?: string;
  link?: { label: string; href: string };
  /** كلمات إضافية للبحث */
  search?: string;
};

export const commands: Command[] = [
  // ───────────── المحاضرة 1
  {
    id: "install",
    lecture: 1,
    topic: "setup",
    title: "تسطيب البرامج",
    goal: "قبل ما تبدأ، جهّز Excel وPower BI Desktop على جهازك.",
    steps: [
      "سطّب `Microsoft Excel` وفعّله باشتراكك.",
      "نزّل `Power BI Desktop` من موقع مايكروسوفت، وهو مجاني.",
      "افتح ملف المحاضرة واتأكد إنه بيفتح وبتقدر تعدّل فيه.",
    ],
    link: {
      label: "صفحة تحميل Power BI Desktop",
      href: "https://www.microsoft.com/en-us/download/details.aspx?id=58494",
    },
    search: "تنصيب تثبيت تحميل setup install office باور بي اي",
  },
  {
    id: "name-table",
    lecture: 1,
    topic: "setup",
    title: "تسمية الجدول",
    goal: "اسم واضح للجدول يسهّل عليك تلاقيه وتستخدمه بعدين.",
    keys: ["Ctrl+T"],
    steps: [
      "اقف على أي خلية جوه البيانات واضغط {Ctrl+T} وبعدها `OK`.",
      "من تبويب `Table Design`، هتلاقي خانة `Table Name` في أقصى الشمال.",
      "اكتب الاسم من غير مسافات، واضغط {Enter}.",
    ],
    example: [{ before: "Bike Sales", after: "Bike_Sales" }],
    note: "Excel مش بيقبل المسافات في اسم الجدول. لو الاسم كلمتين، افصل بينهم بـ _",
    search: "format as table اسم تحويل لجدول",
  },
  {
    id: "proper",
    lecture: 1,
    topic: "clean",
    title: "توحيد شكل الحروف",
    goal: "لما تلاقي أسماء حروفها كلها كبيرة وأسماء كلها صغيرة.",
    keys: ["PROPER"],
    formula: "=PROPER(B2)",
    steps: [
      "اعمل `Insert` لعمود جديد جنب العمود الأصلي.",
      "في أول خلية اكتب `=PROPER` واضغط {Tab}، وده بيفتح القوس لوحده.",
      "اختار أول اسم في العمود الأصلي واضغط {Enter}.",
      "كمّل المعادلة لباقي العمود، وبعدها انقل النتيجة للعمود الأصلي كقيم.",
    ],
    example: [
      { before: "john adams", after: "John Adams" },
      { before: "JAMES MONROE", after: "James Monroe" },
    ],
    note: "راجع الأسماء بعدها. PROPER بتحوّل McKinley لـ Mckinley، ودي محتاجة تتصلح بإيدك.",
    search: "كابيتال سمول capital small upper lower حروف كبيرة صغيرة اسماء",
  },
  {
    id: "trim",
    lecture: 1,
    topic: "clean",
    title: "حذف المسافات الزيادة",
    goal: "لما يكون فيه مسافات قبل الاسم أو أكتر من مسافة بين الكلمات.",
    keys: ["TRIM"],
    formula: "=TRIM(D2)",
    steps: [
      "اعمل عمود جديد.",
      "اكتب `=TRIM` واضغط {Tab}.",
      "اختار أول اسم واضغط {Enter}، وكمّل لباقي العمود.",
      "انقل النتيجة للعمود الأصلي كقيم.",
    ],
    example: [
      { before: "    Aaron Burr", after: "Aaron Burr" },
      { before: "George    Clinton", after: "George Clinton" },
    ],
    note: "تقدر تعمل الخطوتين مرة واحدة: =PROPER(TRIM(B2))",
    search: "فراغات spaces مسافة",
  },
  {
    id: "paste-values",
    lecture: 1,
    topic: "clean",
    title: "نقل النتيجة كقيم من غير المعادلة",
    goal: "بعد PROPER أو TRIM، عشان ترجّع النتيجة مكان العمود الأصلي.",
    keys: ["Paste Values (123)"],
    steps: [
      "حدد العمود اللي صلحته واضغط {Ctrl+C}.",
      "اقف على أول خلية في العمود الأصلي.",
      "كليك يمين، ومن `Paste Options` اختار الأيقونة اللي عليها `123`.",
      "امسح العمود المساعد.",
    ],
    note: "لو عملت Paste عادي، المعادلة هي اللي هتتنقل، وهتضرب لما تمسح العمود المساعد.",
    search: "لصق قيم paste special values",
  },
  {
    id: "decimals",
    lecture: 1,
    topic: "format",
    title: "إخفاء الكسور من الأرقام",
    goal: "لما الأرقام تظهر زي 44.00 وإنت عايزها 44.",
    keys: ["Ctrl+1"],
    steps: [
      "حدد العمود واضغط {Ctrl+1}، هتفتح شاشة `Format Cells`.",
      "اختار `Currency`.",
      "غيّر `Decimal places` من `2` لـ `0`.",
      "اضغط `OK`.",
    ],
    example: [{ before: "$5,000.00", after: "$5,000" }],
    note: "ده بيغيّر شكل الرقم بس. لو القيمة 44.60 هتظهر 45، لكن الحسابات هتفضل على 44.60.",
    search: "عشري decimal currency عملة رقم صحيح",
  },
  {
    id: "dates",
    lecture: 1,
    topic: "format",
    title: "توحيد شكل التواريخ",
    goal: "لما يكون فيه تواريخ مختصرة وتواريخ بالتفاصيل في نفس الجدول.",
    keys: ["Ctrl+1"],
    steps: [
      "اقف على أول تاريخ.",
      "اضغط {Ctrl+Shift+→} وبعدها {Ctrl+Shift+↓}، وكده عمودين التاريخ اتحددوا.",
      "اضغط {Ctrl+1} واختار `Date`.",
      "اختار الشكل اللي يناسبك واضغط `OK`.",
    ],
    example: [
      { before: "44391", after: "14-Jul-2021" },
      { before: "Wednesday, July 14, 2021", after: "14-Jul-2021" },
    ],
    note: "لو التاريخ ظاهر كرقم زي 44391 فده طبيعي: Excel بيخزن التاريخ كعدد أيام، والتنسيق بيرجّعه لشكله.",
    search: "تاريخ date format",
  },

  // ───────────── المحاضرة 2
  {
    id: "process",
    lecture: 2,
    topic: "setup",
    title: "الخطوات الستة لتحليل البيانات",
    goal: "الترتيب اللي بنمشي عليه في أي ملف، وموجود في أول شيت في ملف المحاضرة.",
    steps: [
      "`Business Question`: حدد السؤال. مثلًا: تقرير إيرادات حسب الفئة والسنة والدولة.",
      "`Get Data`: هات البيانات.",
      "`Explore Data`: استكشفها وافهم الأعمدة.",
      "`Prepare Data`: نضفها وجهزها.",
      "`Analyze Data`: لخصها بـ Pivot Table.",
      "`Present Data`: اعرضها في تقرير تفاعلي.",
    ],
    search: "DA process منهج مراحل",
  },
  {
    id: "working-sheet",
    lecture: 2,
    topic: "setup",
    title: "نسخة للشغل وتحويلها لجدول",
    goal: "عشان البيانات الأصلية تفضل سليمة لو حصل غلط.",
    keys: ["Ctrl+T"],
    steps: [
      "كليك يمين على اسم الشيت، واختار `Move or Copy`.",
      "علّم على `Create a copy` واضغط `OK`.",
      "سمّي النسخة `Working Sheet`.",
      "اقف على أي خلية واضغط {Ctrl+T} وبعدها `OK`.",
      "سمّي الجدول `Bike_Sales` واضغط {Enter}.",
    ],
    search: "copy sheet نسخ شيت backup",
  },
  {
    id: "remove-duplicates",
    lecture: 2,
    topic: "clean",
    title: "حذف الصفوف المتكررة",
    goal: "أول خطوة بعد تحويل البيانات لجدول، عشان الإجماليات تطلع صح.",
    keys: ["Remove Duplicates"],
    steps: [
      "اقف جوه الجدول وافتح تبويب `Table Design`.",
      "اختار `Remove Duplicates`.",
      "سيب كل الأعمدة متعلّم عليها واضغط `OK`.",
    ],
    example: [{ before: "113,036 صف", after: "112,036 صف" }],
    note: "لو علّمت على عمود واحد بس، Excel هيحذف أي صف قيمته متكررة في العمود ده، حتى لو باقي الصف مختلف.",
    search: "تكرار duplicate مكرر",
  },
  {
    id: "create-pivot",
    lecture: 2,
    topic: "pivot",
    title: "إنشاء Pivot Table",
    goal: "لما تحب تلخص بيانات كتير في جدول صغير فيه اللي محتاجه بس.",
    keys: ["Summarize with PivotTable"],
    steps: [
      "اقف جوه الجدول وافتح تبويب `Table Design`.",
      "اختار `Summarize with PivotTable`.",
      "اختار `New Worksheet` واضغط `OK`.",
      "سمّي الشيت الجديد `Revenue Report`.",
    ],
    search: "بيفوت محوري تلخيص summarize",
  },
  {
    id: "pivot-areas",
    lecture: 2,
    topic: "pivot",
    title: "توزيع الأعمدة على مربعات الـ Pivot",
    goal: "عشان تعرف كل عمود تحطه فين.",
    keys: ["PivotTable Fields"],
    steps: [
      "اقف جوه مساحة الـ Pivot Table، هتظهر لوحة `PivotTable Fields` على اليمين.",
      "`Filters`: البيانات اللي هتصفّي بيها التقرير كله.",
      "`Rows`: اللي عايزه يظهر صفوف، زي الدولة.",
      "`Columns`: اللي عايزه يظهر أعمدة، زي السنة.",
      "`Values`: أي حاجة فيها أرقام بتتحسب، زي الإيراد.",
      "اسحب اسم العمود من فوق وحطه في المربع المناسب.",
    ],
    note: "لو اللوحة اختفت، اقف على خلية جوه الـ Pivot. لو لسه مش ظاهرة، من PivotTable Analyze اختار Field List.",
    search: "fields rows columns values filters صفوف اعمدة",
  },
  {
    id: "pivot-filter",
    lecture: 2,
    topic: "pivot",
    title: "تصفية التقرير بالفئة",
    goal: "عشان التقرير يعرض منتج معين بس، زي Mountain Bikes.",
    keys: ["Filters"],
    steps: [
      "اسحب `Product_Category` و`Sub_Category` لمربع `Filters`.",
      "فوق الـ Pivot، افتح السهم جنب `Product_Category` واختار `Bikes`.",
      "افتح السهم جنب `Sub_Category` واختار `Mountain Bikes`.",
    ],
    search: "فلتر filter تصفية category",
  },
  {
    id: "pivot-rows",
    lecture: 2,
    topic: "pivot",
    title: "عرض الدول وتحتها الولايات",
    goal: "لما تحب تشوف الإجمالي لكل دولة وتفاصيلها تحتها.",
    keys: ["Rows"],
    steps: [
      "اسحب `Country` لمربع `Rows`.",
      "من سهم `Row Labels` اختار الدول اللي عايزها، زي أول دولتين.",
      "اسحب `State` في `Rows` تحت `Country`، فتظهر ولايات كل دولة تحتها.",
    ],
    note: "الترتيب جوه مربع Rows مهم: اللي فوق هو المستوى الرئيسي.",
    search: "country state دولة ولاية hierarchy",
  },
  {
    id: "pivot-values",
    lecture: 2,
    topic: "pivot",
    title: "تغيير طريقة الحساب: مجموع أو متوسط",
    goal: "Excel بيحسب المجموع تلقائيًا، ومن هنا تغيّره لمتوسط أو أعلى قيمة.",
    keys: ["Value Field Settings"],
    steps: [
      "اسحب `Revenue` لمربع `Values`، هتظهر باسم `Sum of Revenue`.",
      "افتح السهم اللي جنبها واختار آخر اختيار، `Value Field Settings`.",
      "اختار `Average` أو `Max`، أو ارجع لـ `Sum`.",
      "اضغط `OK`.",
    ],
    search: "sum average max min count مجموع متوسط",
  },
  {
    id: "pivot-format",
    lecture: 2,
    topic: "format",
    title: "تنسيق أرقام الـ Pivot",
    goal: "عشان الإيراد يظهر كعملة من غير كسور.",
    keys: ["Number Format"],
    steps: [
      "افتح السهم جنب `Sum of Revenue` واختار `Value Field Settings`.",
      "اضغط `Number Format`.",
      "اختار `Currency` وخلي `Decimal places` بـ `0`.",
      "اضغط `OK` مرتين.",
    ],
    example: [{ before: "2763157", after: "$2,763,157" }],
    note: "التنسيق من هنا بيفضل ثابت حتى لو شكل الـ Pivot اتغيّر، بعكس تنسيق الخلايا العادي.",
    search: "currency عملة decimal",
  },
  {
    id: "refresh",
    lecture: 2,
    topic: "pivot",
    title: "تحديث الـ Pivot بعد تغيير البيانات",
    goal: "أي تعديل في الشيت الأصلي مش هيظهر في الـ Pivot غير لما تعمل Refresh.",
    keys: ["Refresh"],
    steps: [
      "اقف جوه الـ Pivot Table.",
      "افتح تبويب `PivotTable Analyze`.",
      "اضغط `Refresh`.",
    ],
    note: "اختصارها Alt+F5، ولو عندك أكتر من Pivot استخدم Refresh All.",
    search: "تحديث ريفريش",
  },

  // ───────────── المحاضرة 3
  {
    id: "pivot-chart",
    lecture: 3,
    topic: "charts",
    title: "تحويل الـ Pivot لرسم بياني",
    goal: "عشان تعرف مين الأعلى ومين الأقل بنظرة، بدل مقارنة الأرقام.",
    keys: ["PivotChart"],
    steps: [
      "اقف جوه الـ Pivot Table وافتح `PivotTable Analyze`.",
      "اختار `PivotChart`.",
      "اختار نوع الرسم، وأشهرهم `Column`، واضغط `OK`.",
    ],
    note: "الرسم مربوط بالـ Pivot: لو غيّرت الفلتر أو الفئة، الرسم بيتغيّر معاه.",
    search: "تشارت chart شارت رسم column",
  },
  {
    id: "chart-elements",
    lecture: 3,
    topic: "charts",
    title: "إضافة عناصر الرسم وتغيير شكله",
    goal: "عنوان، وأرقام على الأعمدة، ومحاور، وألوان.",
    keys: ["+", "Brush"],
    steps: [
      "حدد الرسم، هتظهر جنبه علامة `+` وعلامة الفرشة.",
      "من `+` اختار `Axes` لإظهار المحور الرأسي أو الأفقي.",
      "`Data Labels`: الأرقام على كل عمود.",
      "`Data Table`: جدول صغير بالأرقام تحت المحور الأفقي.",
      "`Gridlines`: الخطوط الخلفية ورا الأعمدة.",
      "`Chart Title`: عنوان يعبّر عن الرسم.",
      "من الفرشة غيّر الـ `Style` والـ `Color`.",
    ],
    note: "لو حطيت Data Labels، غالبًا مش محتاج Data Table ولا Gridlines. كل ما الرسم أبسط، قراءته أسهل.",
    search: "labels title gridlines axes style لون عنوان",
  },
  {
    id: "field-buttons",
    lecture: 3,
    topic: "charts",
    title: "إخفاء أزرار الفلتر من الرسم",
    goal: "عشان الرسم يبقى نضيف من غير الأزرار الرمادي اللي جواه.",
    keys: ["Field Buttons"],
    steps: [
      "حدد الرسم وافتح `PivotChart Analyze`.",
      "اضغط `Field Buttons`، آخر اختيار على اليمين.",
    ],
    search: "filter buttons hide اخفاء",
  },
  {
    id: "slicer",
    lecture: 3,
    topic: "interactive",
    title: "إضافة Slicer",
    goal: "أزرار فلترة ظاهرة، تخلي أي حد يقدر يستخدم التقرير.",
    keys: ["Insert Slicer"],
    steps: [
      "اقف جوه الـ Pivot Table وافتح `PivotTable Analyze`.",
      "اختار `Insert Slicer`.",
      "علّم على العمود اللي عايز تفلتر بيه، زي `Age_Group`، واضغط `OK`.",
      "اضغط على أي اختيار، والجدول والرسم هيتغيّروا على أساسه.",
    ],
    note: "لاختيار أكتر من قيمة، اضغط Ctrl مع الكليك.",
    search: "سلايسر فلتر تفاعلي interactive",
  },
  {
    id: "slicer-style",
    lecture: 3,
    topic: "interactive",
    title: "تعديل شكل الـ Slicer أو حذفه",
    goal: "تغيير اللون وترتيب الأزرار جنب بعض أو تحت بعض.",
    keys: ["Slicer"],
    steps: [
      "حدد الـ Slicer، هيظهر تبويب `Slicer` فوق.",
      "غيّر الشكل من `Slicer Styles`.",
      "غيّر عدد الأعمدة من `Columns`، والأزرار هتترتب جنب بعض.",
      "للحذف: كليك يمين عليه واختار `Remove`.",
    ],
    search: "سلايسر ازالة delete remove columns",
  },
  {
    id: "timeline",
    lecture: 3,
    topic: "interactive",
    title: "إضافة Timeline للتواريخ",
    goal: "شريط زمني تحدد بيه الفترة اللي عايز تركز عليها.",
    keys: ["Insert Timeline"],
    steps: [
      "اقف جوه الـ Pivot Table وافتح `PivotTable Analyze`.",
      "اختار `Insert Timeline`، وعلّم على عمود التاريخ، واضغط `OK`.",
      "غيّر الوحدة من `Months` لـ `Quarters` أو `Years`.",
      "اسحب على الشريط عشان تحدد الفترة.",
    ],
    note: "الـ Timeline بيشتغل مع أعمدة التاريخ الحقيقية بس. لو التاريخ متخزن كنص مش هيظهر في القايمة.",
    search: "تايم لاين فترة شهر ربع سنة quarter",
  },
  {
    id: "find-replace",
    lecture: 3,
    topic: "clean",
    title: "تحويل الاختصارات لكلمات واضحة",
    goal: "لما يكون العمود فيه M وS، وإنت عايزها Married وSingle.",
    keys: ["Ctrl+H"],
    steps: [
      "اقف على `B2`، أول خلية في `Marital Status`.",
      "اضغط {Ctrl+Shift+↓} لتحديد العمود.",
      "اضغط {Ctrl+H} وافتح `Options`.",
      "علّم على `Match case`، وخلي `Search` على `By Columns`.",
      "في `Find what` اكتب `M`، وفي `Replace with` اكتب `Married`، واضغط `Replace All`.",
      "كررها: `S` تبقى `Single`.",
    ],
    example: [
      { before: "M", after: "Married" },
      { before: "S", after: "Single" },
    ],
    note: "حدد العمود الأول، لأن M في عمود Gender معناها Male. وMatch case مهمة هناك: من غيرها، لو بدّلت F بـ Female وبعدها M بـ Male، حرف m اللي جوه Female هيتبدّل كمان.",
    search: "replace استبدال بحث find marital gender",
  },
  {
    id: "income",
    lecture: 3,
    topic: "format",
    title: "تنسيق عمود الدخل",
    goal: "تحويل Income لعملة من غير كسور.",
    keys: ["Ctrl+1"],
    steps: [
      "اقف على `D2` واضغط {Ctrl+Shift+↓}.",
      "اضغط {Ctrl+1} واختار `Currency`.",
      "غيّر `Decimal places` من `2` لـ `0` واضغط `OK`.",
    ],
    example: [{ before: "$40,000.00", after: "$40,000" }],
    search: "income دخل currency decimal",
  },
  {
    id: "commute",
    lecture: 3,
    topic: "clean",
    title: "ترتيب فئات المسافة",
    goal: "عشان فئة 10+ تظهر في الآخر بدل ما تيجي في وسط الترتيب.",
    keys: ["Ctrl+H"],
    steps: [
      "اقف على `J2`، أول خلية في `Commute Distance`، واضغط {Ctrl+Shift+↓}.",
      "اضغط {Ctrl+H}.",
      "في `Find what` اكتب `10+`، وفي `Replace with` اكتب `More than 10`.",
      "اضغط `Replace All`.",
    ],
    example: [{ before: "10+ Miles", after: "More than 10 Miles" }],
    note: "Excel بيرتب النصوص حرف بحرف، فـ 10+ بتيجي قبل 2-5. لما تبدأ بحرف بدل رقم بتنزل الآخر.",
    search: "distance مسافة ترتيب sort miles",
  },
  {
    id: "ifs",
    lecture: 3,
    topic: "clean",
    title: "تقسيم الأعمار لفئات بـ IFS",
    goal: "لما تحب تحلل حسب فئة عمرية بدل كل سن لوحده.",
    keys: ["IFS"],
    formula: '=IFS(L2>55,"Seniors",L2>=30,"Adults",L2<30,"Young")',
    steps: [
      "اعمل عمود جديد وسمّيه `Age Group`.",
      "اكتب `=IFS` واضغط {Tab}، وبعدها {Ctrl+A} لفتح شاشة `Function Arguments`.",
      "الشرط الأول `L2>55` ونتيجته `Seniors`.",
      "الشرط التاني `L2>=30` ونتيجته `Adults`.",
      "الشرط التالت `L2<30` ونتيجته `Young`.",
      "لو خانة الشرط التالت مش ظاهرة، اضغط {Tab} لحد ما تفتح.",
    ],
    example: [
      { before: "60", after: "Seniors" },
      { before: "42", after: "Adults" },
      { before: "26", after: "Young" },
    ],
    note: "IFS بتقف عند أول شرط يتحقق، فابدأ بالأكبر. لو بدأت بـ L2>=30، اللي عنده 60 هيطلع Adults. والمعادلة موجودة من Excel 2019 وMicrosoft 365 وطالع.",
    search: "if شرط سن عمر age group فئات",
  },
  {
    id: "analysis-sheet",
    lecture: 3,
    topic: "pivot",
    title: "شيت التحليل",
    goal: "بعد ما البيانات تجهز، ابدأ التحليل في شيت منفصل.",
    keys: ["+"],
    steps: [
      "اضغط `+` جنب أسماء الشيتات لفتح شيت جديد.",
      "سمّيه `Analysis Sheet`.",
      "ارجع للجدول، واختار `Summarize with PivotTable`.",
      "اختار `Existing Worksheet` وحدد مكان في شيت التحليل، واضغط `OK`.",
    ],
    search: "dashboard sheet جديد",
  },

  // ───────────── المحاضرة 4
  {
    id: "insert-pivot",
    lecture: 4,
    topic: "pivot",
    title: "إنشاء Pivot Table من شيت التحليل",
    goal: "طريقة تانية غير Summarize with PivotTable: تبدأ من المكان اللي عايز الجدول يظهر فيه.",
    keys: ["Insert > PivotTable"],
    steps: [
      "في `Analysis Sheet`، اقف على الخلية اللي عايز الجدول يبدأ منها.",
      "افتح تبويب `Insert` واختار `PivotTable`.",
      "في خانة `Table/Range` اكتب اسم الجدول، زي `bike_buyers`.",
      "أو روح لشيت البيانات، واقف على أي خلية في الجدول، واضغط {Ctrl+A}، واسم الجدول هيظهر لوحده.",
      "اتأكد إن المكان `Existing Worksheet` واضغط `OK`.",
    ],
    note: "هنا بتظهر فايدة تسمية الجدول: بتكتب اسمه بدل ما تحدد البيانات كل مرة.",
    search: "ادراج بيفوت طريقة جديدة existing table range",
  },
  {
    id: "q1-pivot",
    lecture: 4,
    topic: "pivot",
    title: "السؤال الأول: متوسط الدخل والشراء",
    goal: "مقارنة متوسط دخل اللي اشترى واللي ما اشتراش، حسب الحالة الاجتماعية.",
    keys: ["Average"],
    steps: [
      "اسحب `Income` لمربع `Values`.",
      "افتح السهم جنب `Sum of Income`، واختار `Value Field Settings`، وغيّرها لـ `Average`.",
      "اسحب `Marital Status` لمربع `Rows`.",
      "اسحب `Purchased Bike` لمربع `Columns`.",
    ],
    note: "الحالة الاجتماعية اتحطت في Rows مش Filters لأنها اختيارين بس، فالمقارنة بينهم تبان على طول. النتيجة: اللي اشتروا متوسط دخلهم أعلى في الحالتين (متزوج `$60,346` مقابل `$57,492`، وأعزب `$55,760` مقابل `$51,085`).",
    search: "income average marital status دخل متوسط متزوج اعزب",
  },
  {
    id: "grand-totals",
    lecture: 4,
    topic: "pivot",
    title: "إخفاء الإجماليات من الـ Pivot",
    goal: "لما صف وعمود Grand Total مش مفيدين للمقارنة.",
    keys: ["Grand Totals"],
    steps: [
      "اقف جوه الـ Pivot Table وافتح تبويب `Design`.",
      "اختار `Grand Totals`، على الشمال.",
      "اختار `Off for Rows and Columns`.",
    ],
    search: "grand total اجمالي استبعاد design",
  },
  {
    id: "sort-yes-first",
    lecture: 4,
    topic: "pivot",
    title: "إظهار Yes قبل No",
    goal: "تغيير ترتيب الأعمدة في الـ Pivot، والرسم هيتغير معاه.",
    keys: ["Sort Z to A"],
    steps: [
      "كليك يمين على `No` في عنوان العمود.",
      "اختار `Sort`.",
      "اختار `Sort Z to A`.",
    ],
    example: [{ before: "No | Yes", after: "Yes | No" }],
    search: "ترتيب sort تصاعدي تنازلي",
  },
  {
    id: "q1-chart",
    lecture: 4,
    topic: "charts",
    title: "رسم السؤال الأول وتبسيطه",
    goal: "Column Chart يركز على المهم بس، من غير عناصر زيادة.",
    keys: ["PivotChart", "+"],
    steps: [
      "اقف جوه الـ Pivot، ومن `PivotTable Analyze` اختار `PivotChart` وبعدها `Column`.",
      "من علامة `+` افتح `Axes` والغي `Primary Vertical`.",
      "علّم على `Data Labels`، فالأرقام تظهر على الأعمدة بدل المحور.",
      "الغي `Gridlines`.",
      "علّم على `Chart Title` واكتب `Average Income vs. Purchasing`.",
      "من `PivotChart Analyze` اضغط `Field Buttons` لإخفاء أزرار الفلتر.",
    ],
    search: "column chart عنوان محور gridlines تبسيط",
  },
  {
    id: "series-fill",
    lecture: 4,
    topic: "charts",
    title: "اختيار لون الأعمدة بنفسك",
    goal: "لما الألوان الجاهزة في الفرشة مش مناسبة.",
    keys: ["Fill"],
    steps: [
      "للألوان الجاهزة: حدد الرسم واضغط على الفرشة، وغيّر `Style` أو `Color`.",
      "للون من اختيارك: كليك يمين على أي عمود في الرسم.",
      "اضغط `Fill` واختار اللون.",
    ],
    note: "أول ضغطة على العمود بتحدد المجموعة كلها، زي كل أعمدة Yes. لو ضغطت مرة تانية هيتحدد العمود ده لوحده.",
    search: "لون الوان color brush فرشة",
  },
  {
    id: "q2-commute",
    lecture: 4,
    topic: "charts",
    title: "السؤال الثاني: المسافة والشراء",
    goal: "تأثير مسافة المشوار اليومي على شراء الدراجات، برسم Line.",
    keys: ["Count", "Line with Markers"],
    steps: [
      "في نفس الشيت، سيب مسافة بعد الجدول الأول واعمل Pivot جديد بنفس الخطوات.",
      "اسحب `Commute Distance` لمربع `Rows`، و`Purchased Bike` لمربع `Columns`.",
      "اسحب `ID` لمربع `Values`، وغيّرها من `Sum` لـ `Count`.",
      "الغي الـ `Grand Totals`، ورتّب `Yes` قبل `No`.",
      "اعمل `PivotChart` واختار `Line with Markers`.",
      "اخفي الـ `Field Buttons`، واكتب العنوان `Distance vs. Purchasing`.",
    ],
    note: "ID رقم، فـ Excel بيجمعه تلقائيًا، ومجموع الأرقام دي مالوش معنى. Count بيعد العملاء. النتيجة: 55% من اللي مشوارهم ميل أو أقل اشتروا، مقابل 30% من اللي أطول من 10 ميل.",
    search: "commute distance line chart مسافة خط عدد count id",
  },
  {
    id: "q3-age",
    lecture: 4,
    topic: "charts",
    title: "السؤال الثالث: الفئة العمرية والشراء",
    goal: "أي فئة عمرية بتشتري أكتر.",
    keys: ["Count", "Column"],
    steps: [
      "سيب مسافة بعد الجداول الموجودة واعمل Pivot جديد.",
      "اسحب `Age Group` لمربع `Rows`، و`Purchased Bike` لمربع `Columns`.",
      "اسحب `ID` لمربع `Values`، وغيّرها من `Sum` لـ `Count`.",
      "الغي الـ `Grand Totals`، ورتّب `Yes` قبل `No`.",
      "اعمل `PivotChart` واختار `Column`.",
    ],
    note: "Adults أكتر فئة في العدد: 392 اشتروا من 746. عدد كل فئة مختلف، فقارن بالنسبة كمان: `Adults 53%` و`Young 42%` و`Seniors 32%`.",
    search: "age group عمر سن فئات adults seniors young",
  },
  {
    id: "dashboard-sheet",
    lecture: 4,
    topic: "interactive",
    title: "بداية الـ Dashboard",
    goal: "مرحلة Data Presentation: لوحة تفاعلية واحدة تجمع الرسوم.",
    keys: ["+"],
    steps: ["اضغط `+` جنب أسماء الشيتات لفتح شيت جديد.", "سمّيه `Dashboard`."],
    search: "داشبورد لوحة عرض present presentation",
  },
  {
    id: "clean-canvas",
    lecture: 4,
    topic: "interactive",
    title: "تحويل الشيت لصفحة فاضية",
    goal: "Excel مش معمول للعرض أساسًا، فبنخفي شكل الجدول عشان الـ Dashboard يبان كصفحة.",
    keys: ["View"],
    steps: [
      "في شيت `Dashboard` افتح تبويب `View`.",
      "شيل علامة الصح من `Gridlines`، فخطوط الخلايا تختفي.",
      "شيل علامة الصح من `Headings`، فحروف الأعمدة وأرقام الصفوف تختفي.",
    ],
    note: "ده بيأثر على الشيت المفتوح بس. لترجيعهم، علّم عليهم تاني من نفس المكان.",
    search: "gridlines headings خطوط اخفاء خلفية view",
  },
  {
    id: "dashboard-title",
    lecture: 4,
    topic: "interactive",
    title: "عنوان الـ Dashboard",
    goal: "شكل ملوّن في أعلى الصفحة مكتوب عليه اسم التقرير.",
    keys: ["Insert > Shapes"],
    steps: [
      "من تبويب `Insert` اختار `Shapes`، وبعدها مستطيل من `Rectangles`، زي المستطيل بحواف دائرية.",
      "ارسمه في أعلى الصفحة.",
      "من تبويب `Shape Format` غيّر الـ `Style` واللون.",
      "اكتب جواه العنوان: `Bike Sales Dashboard`.",
      "من تبويب `Home` غيّر شكل الخط وحجمه، وخلي الكلام في النص.",
    ],
    search: "shape header شكل مستطيل عنوان هيدر",
  },
  {
    id: "dashboard-picture",
    lecture: 4,
    topic: "interactive",
    title: "إضافة صورة",
    goal: "صورة أو لوجو جنب العنوان.",
    keys: ["Insert > Pictures"],
    steps: [
      "من تبويب `Insert` اختار `Pictures`.",
      "اختار `Place over Cells`، وبعدها اختار الصورة من جهازك.",
      "اسحب من أركان الصورة لتغيير حجمها، وحطها في مكانها.",
    ],
    note: "Place over Cells بتخلي الصورة حرة فوق الشيت. أما Place in Cell فبتحطها جوه خلية واحدة.",
    search: "صورة لوجو logo image picture over cells",
  },
  {
    id: "move-charts",
    lecture: 4,
    topic: "interactive",
    title: "نقل الرسوم لشيت الـ Dashboard",
    goal: "تجميع الرسوم الثلاثة في صفحة واحدة.",
    keys: ["Ctrl+X", "Ctrl+V"],
    steps: [
      "في `Analysis Sheet` اضغط على أول رسم.",
      "فضل ضاغط {Ctrl} واضغط على الرسم التاني والتالت، فيتحددوا مع بعض.",
      "اضغط {Ctrl+X}.",
      "روح لشيت `Dashboard` واضغط {Ctrl+V}.",
      "رتّب الرسوم وظبّط أحجامها.",
    ],
    note: "الرسوم بتفضل مربوطة بجداول الـ Pivot في Analysis Sheet، فما تمسحش الجداول دي.",
    search: "نقل قص لصق cut paste charts",
  },
  {
    id: "dashboard-slicers",
    lecture: 4,
    topic: "interactive",
    title: "إضافة Slicers للـ Dashboard",
    goal: "فلاتر يختار منها المستخدم، زي النوع أو الوظيفة أو المنطقة.",
    keys: ["Insert Slicer"],
    steps: [
      "اضغط على أول رسم وافتح `PivotChart Analyze`.",
      "اختار `Insert Slicer`.",
      "علّم على `Gender` و`Occupation` و`Region` واضغط `OK`.",
      "من تبويب `Slicer` غيّر عدد الـ `Columns` حسب عدد الاختيارات في كل واحد.",
    ],
    note: "في الأول كل Slicer بيغيّر رسم واحد بس. عشان يغيّر الثلاثة، لازم خطوة Report Connections اللي بعدها.",
    search: "سلايسر فلتر gender occupation region",
  },
  {
    id: "report-connections",
    lecture: 4,
    topic: "interactive",
    title: "ربط الـ Slicer بكل الرسوم",
    goal: "لما تختار من Slicer ورسم واحد بس هو اللي يتغير.",
    keys: ["Report Connections"],
    steps: [
      "اضغط على مربع `Gender`.",
      "من تبويب `Slicer` اختار `Report Connections`.",
      "علّم على جداول الـ Pivot الثلاثة واضغط `OK`.",
      "كرر نفس الخطوات مع `Occupation` و`Region`.",
      "جرّب أي اختيار، والرسوم الثلاثة المفروض تتغير مع بعض.",
    ],
    note: "القايمة بتعرض أسماء جداول الـ Pivot، زي PivotTable2، مش أسماء الرسوم. لو جدول مش ظاهر فيها، غالبًا معمول من بيانات مختلفة.",
    search: "ربط اتصال connection سلايسر تفاعلي كل الرسوم",
  },
];

export const shortcuts: { group: string; items: { keys: string; does: string; from?: string }[] }[] = [
  {
    group: "اختصارات الكيبورد",
    items: [
      { keys: "Ctrl+T", does: "تحويل البيانات لجدول", from: "working-sheet" },
      { keys: "Ctrl+1", does: "فتح شاشة Format Cells", from: "decimals" },
      { keys: "Ctrl+H", does: "بحث واستبدال", from: "find-replace" },
      { keys: "Ctrl+Shift+↓", does: "التحديد لآخر العمود", from: "dates" },
      { keys: "Ctrl+Shift+→", does: "التحديد لآخر الصف", from: "dates" },
      { keys: "Ctrl+A", does: "فتح Function Arguments وإنت بتكتب معادلة", from: "ifs" },
      { keys: "Tab", does: "إكمال اسم المعادلة وفتح القوس", from: "proper" },
    ],
  },
  {
    group: "المعادلات",
    items: [
      { keys: "=PROPER(B2)", does: "أول حرف من كل كلمة كبير والباقي صغير", from: "proper" },
      { keys: "=TRIM(D2)", does: "حذف المسافات الزيادة", from: "trim" },
      {
        keys: '=IFS(L2>55,"Seniors",L2>=30,"Adults",L2<30,"Young")',
        does: "تقسيم الأعمار لفئات",
        from: "ifs",
      },
    ],
  },
  {
    group: "أماكن الأدوات",
    items: [
      { keys: "Table Design > Remove Duplicates", does: "حذف الصفوف المتكررة", from: "remove-duplicates" },
      { keys: "Table Design > Summarize with PivotTable", does: "إنشاء Pivot Table", from: "create-pivot" },
      { keys: "Insert > PivotTable", does: "إنشاء Pivot Table من أي شيت", from: "insert-pivot" },
      { keys: "Design > Grand Totals", does: "إخفاء إجماليات الـ Pivot", from: "grand-totals" },
      { keys: "PivotTable Analyze > Refresh", does: "تحديث الـ Pivot", from: "refresh" },
      { keys: "PivotTable Analyze > PivotChart", does: "إنشاء رسم بياني", from: "pivot-chart" },
      { keys: "PivotTable Analyze > Insert Slicer", does: "إضافة أزرار فلترة", from: "slicer" },
      { keys: "PivotTable Analyze > Insert Timeline", does: "إضافة شريط زمني", from: "timeline" },
      { keys: "Slicer > Report Connections", does: "ربط الـ Slicer بكل الرسوم", from: "report-connections" },
      { keys: "View > Gridlines", does: "إخفاء خطوط الخلايا", from: "clean-canvas" },
      { keys: "PivotChart Analyze > Field Buttons", does: "إخفاء أزرار الرسم", from: "field-buttons" },
    ],
  },
];

/** توحيد الكتابة العربي عشان البحث يلاقي الكلمة مهما اتكتبت */
export function normalize(s: string) {
  return s
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0640`{}]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/\s*\+\s*/g, "+")
    .replace(/\s+/g, " ")
    .trim();
}

const index = new Map(
  commands.map((c) => [
    c.id,
    normalize(
      [c.title, c.goal, c.keys?.join(" "), c.formula, ...c.steps, c.note, c.search].filter(Boolean).join(" "),
    ),
  ]),
);

export function matches(id: string, query: string) {
  const text = index.get(id) ?? "";
  return normalize(query)
    .split(" ")
    .every((w) => text.includes(w));
}
