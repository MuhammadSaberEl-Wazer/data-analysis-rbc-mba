import { Browser } from "@/components/browser";

export default function Home() {
  return (
    <>
      <h1 className="text-2xl font-bold sm:text-3xl">أوامر تحليل البيانات</h1>
      <p className="mt-1 mb-3 max-w-prose text-muted">
        ابحث عن الأمر، أو اختار المحاضرة والموضوع، وافتحه تلاقي الخطوات بالترتيب.
      </p>
      <Browser />
    </>
  );
}
