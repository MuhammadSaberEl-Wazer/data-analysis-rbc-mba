"use client";

import { ArrowLeft, ChevronDown, ExternalLink } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { type Command, lectures, topics } from "@/lib/data";
import { CopyButton } from "./copy-button";
import { Keys, Rich } from "./rich";

export function CommandList({ items, showLecture = true }: { items: Command[]; showLecture?: boolean }) {
  const [open, setOpen] = useState<ReadonlySet<string>>(new Set());

  // فتح الأمر المطلوب لو اللينك فيه #id
  useEffect(() => {
    const openHash = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      if (!id) return;
      flushSync(() => setOpen((prev) => new Set(prev).add(id)));
      document.getElementById(id)?.scrollIntoView({ block: "start" });
    };
    // بعد ما Next يخلص الـ scroll بتاعه
    const timer = setTimeout(openHash, 50);
    window.addEventListener("hashchange", openHash);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("hashchange", openHash);
    };
  }, []);

  // لو حد طبع الصفحة بـ Ctrl+P، الخطوات كلها تظهر، وبعدها ترجع زي ما كانت
  useEffect(() => {
    let saved: ReadonlySet<string> | null = null;
    const before = () =>
      flushSync(() =>
        setOpen((prev) => {
          saved = prev;
          return new Set(items.map((c) => c.id));
        }),
      );
    const after = () => saved && setOpen(saved);
    window.addEventListener("beforeprint", before);
    window.addEventListener("afterprint", after);
    return () => {
      window.removeEventListener("beforeprint", before);
      window.removeEventListener("afterprint", after);
    };
  }, [items]);

  const setOne = (id: string, value: boolean) =>
    setOpen((prev) => {
      if (prev.has(id) === value) return prev;
      const next = new Set(prev);
      if (value) next.add(id);
      else next.delete(id);
      return next;
    });

  const allOpen = items.length > 0 && items.every((c) => open.has(c.id));
  const groups = lectures
    .map((l) => ({ lecture: l, list: items.filter((c) => c.lecture === l.id) }))
    .filter((g) => g.list.length > 0);

  return (
    <div className="min-w-0">
      <div className="space-y-8">
        {groups.map(({ lecture, list }, i) => (
          <section key={lecture.id} aria-label={lecture.name}>
            <div className="mb-2 flex min-h-11 items-end justify-between gap-4">
              {showLecture ? (
                <h2 className="font-semibold">
                  {lecture.name}
                  <span className="block text-sm font-normal text-muted">{lecture.title}</span>
                </h2>
              ) : (
                <h2 className="self-center font-semibold">الأوامر بالترتيب</h2>
              )}
              {i === 0 && (
                <button
                  type="button"
                  onClick={() => setOpen(allOpen ? new Set() : new Set(items.map((c) => c.id)))}
                  className="no-print min-h-11 shrink-0 rounded-md px-1 text-sm font-medium text-accent underline-offset-4 hover:underline"
                >
                  {allOpen ? "قفل الكل" : "فتح الكل"}
                </button>
              )}
            </div>
            <div className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-surface">
              {list.map((c) => (
                <Item key={c.id} command={c} open={open.has(c.id)} onToggle={(v) => setOne(c.id, v)} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

function Item({ command: c, open, onToggle }: { command: Command; open: boolean; onToggle: (v: boolean) => void }) {
  return (
    <details id={c.id} open={open} onToggle={(e) => onToggle(e.currentTarget.open)} className="group">
      <summary className="flex list-none items-start gap-3 px-4 py-3.5 -outline-offset-2 hover:bg-sunken/60 sm:px-5">
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-semibold">{c.title}</span>
            {c.keys?.map((k) => (
              <KeyTag key={k} label={k} />
            ))}
          </span>
          <span className="mt-0.5 block text-sm text-muted">{c.goal}</span>
        </span>
        <ChevronDown
          className="mt-1 size-5 shrink-0 text-muted transition-transform group-open:rotate-180 motion-reduce:transition-none"
          aria-hidden
        />
      </summary>

      <div className="space-y-5 px-4 pt-1 pb-6 sm:px-5">
        {c.formula && (
          <div className="flex items-center gap-2 rounded-md border border-line bg-page p-1.5 ps-3" dir="ltr">
            <span className="font-serif text-sm text-muted italic" aria-hidden>
              fx
            </span>
            <code className="min-w-0 flex-1 px-2 font-mono text-sm break-words">{c.formula}</code>
            <CopyButton text={c.formula} />
          </div>
        )}

        <ol className="max-w-prose space-y-1.5">
          {c.steps.map((s, i) => (
            <li key={i} className="flex gap-3">
              <span className="w-5 shrink-0 text-center leading-8 font-semibold text-accent tabular-nums">{i + 1}</span>
              <span className="min-w-0 leading-8">
                <Rich text={s} />
              </span>
            </li>
          ))}
        </ol>

        {c.example && (
          <div>
            <p className="mb-1.5 text-sm font-medium text-muted">مثال</p>
            <ul className="space-y-1.5">
              {c.example.map((e) => (
                <li key={e.before} className="flex flex-wrap items-center gap-2 text-sm">
                  <bdi className="rounded border border-line px-2 py-1 whitespace-pre text-muted">{e.before}</bdi>
                  <ArrowLeft className="size-4 text-muted" aria-label="بيتحول إلى" />
                  <bdi className="rounded border border-accent/40 bg-accent-soft px-2 py-1 font-medium">{e.after}</bdi>
                </li>
              ))}
            </ul>
          </div>
        )}

        {c.note && (
          <p className="max-w-prose rounded-md bg-sunken px-4 py-3 text-sm leading-7">
            <strong className="font-semibold">توضيح: </strong>
            <Rich text={c.note} />
          </p>
        )}

        {c.link &&
          (c.link.href.startsWith("/") ? (
            <Link
              href={c.link.href}
              className="inline-flex min-h-11 items-center gap-2 font-medium text-accent underline underline-offset-4"
            >
              {c.link.label}
              <ArrowLeft className="size-4" aria-hidden />
            </Link>
          ) : (
            <a
              href={c.link.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 font-medium text-accent underline underline-offset-4"
            >
              {c.link.label}
              <ExternalLink className="size-4" aria-hidden />
            </a>
          ))}

        <p className="text-sm text-muted">
          الموضوع: <bdi>{topics.find((t) => t.id === c.topic)?.label}</bdi>
        </p>
      </div>
    </details>
  );
}

function KeyTag({ label }: { label: string }) {
  if (/^(Ctrl|Alt|Shift)\+/.test(label)) return <Keys combo={label} />;
  return (
    <bdi dir="ltr" className="rounded bg-sunken px-1.5 py-0.5 text-[0.8125rem] leading-5 font-medium text-muted">
      {label}
    </bdi>
  );
}
