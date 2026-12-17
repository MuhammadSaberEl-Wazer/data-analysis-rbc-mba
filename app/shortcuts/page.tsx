import type { Metadata } from "next";
import Link from "next/link";
import { CopyButton } from "@/components/copy-button";
import { Keys } from "@/components/rich";
import { shortcuts } from "@/lib/data";

export const metadata: Metadata = {
  title: "الاختصارات",
  description: "كل الاختصارات والمعادلات وأماكن الأدوات في صفحة واحدة.",
};

function Value({ keys }: { keys: string }) {
  if (keys.startsWith("="))
    return (
      <span dir="ltr" className="flex min-w-0 items-center gap-3">
        <code className="min-w-0 font-mono text-sm break-words text-muted">{keys}</code>
        <CopyButton text={keys} />
      </span>
    );
  if (keys.includes(" > "))
    return (
      <bdi dir="ltr" className="text-sm text-muted">
        {keys.replaceAll(" > ", " › ")}
      </bdi>
    );
  return <Keys combo={keys} />;
}

export default function ShortcutsPage() {
  return (
    <>
      <h1 className="text-2xl font-bold sm:text-3xl">الاختصارات والمعادلات</h1>
      <p className="mt-1 mb-8 max-w-prose text-muted">
        مراجعة سريعة وإنت شغال. اضغط على الوصف تفتح الخطوات كاملة.
      </p>
      <div className="max-w-4xl space-y-10">
        {shortcuts.map((group) => (
          <section key={group.group}>
            <h2 className="mb-3 text-lg font-semibold">{group.group}</h2>
            <ul className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-surface">
              {group.items.map((item) => (
                <li
                  key={item.keys}
                  className="flex flex-col items-start gap-x-6 gap-y-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <Link
                    href={`/#${item.from}`}
                    className="font-medium underline-offset-4 hover:text-accent hover:underline"
                  >
                    {item.does}
                  </Link>
                  <Value keys={item.keys} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
