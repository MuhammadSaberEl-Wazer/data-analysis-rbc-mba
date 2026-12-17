"use client";

import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { commands, lectures, matches, type TopicId, topics } from "@/lib/data";
import { CommandList } from "./command-list";

export function Browser() {
  const [query, setQuery] = useState("");
  const [lecture, setLecture] = useState<number | null>(null);
  const [topic, setTopic] = useState<TopicId | null>(null);
  const [ready, setReady] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  // الفلاتر محفوظة في اللينك عشان تقدر تبعته لزميلك
  useEffect(() => {
    const p = new URLSearchParams(location.search);
    const l = Number(p.get("lecture"));
    if (lectures.some((x) => x.id === l)) setLecture(l);
    const t = topics.find((x) => x.id === p.get("topic"));
    if (t) setTopic(t.id);
    setQuery(p.get("q") ?? "");
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const p = new URLSearchParams();
    if (lecture) p.set("lecture", String(lecture));
    if (topic) p.set("topic", topic);
    if (query.trim()) p.set("q", query.trim());
    const qs = p.toString();
    window.history.replaceState(null, "", (qs ? `?${qs}` : location.pathname) + location.hash);
  }, [ready, lecture, topic, query]);

  // "/" بتنقلك للبحث
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (e.key !== "/" || e.ctrlKey || e.metaKey || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) return;
      e.preventDefault();
      input.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const found = query.trim() ? commands.filter((c) => matches(c.id, query)) : commands;
  const items = found.filter((c) => (!lecture || c.lecture === lecture) && (!topic || c.topic === topic));
  const filtered = Boolean(lecture || topic || query);
  const reset = () => {
    setLecture(null);
    setTopic(null);
    setQuery("");
  };

  return (
    <>
      {/* البحث على شكل شريط المعادلات في Excel */}
      <div className="no-print sticky top-0 z-10 -mx-4 bg-page px-4 py-3 sm:-mx-6 sm:px-6">
        <div className="flex h-12 items-stretch overflow-hidden rounded-lg border border-line-strong bg-surface focus-within:border-accent focus-within:ring-1 focus-within:ring-accent">
          <label htmlFor="q" className="flex items-center ps-4 font-serif text-lg text-muted italic">
            <span aria-hidden>fx</span>
            <span className="sr-only">ابحث في الأوامر</span>
          </label>
          <input
            id="q"
            ref={input}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث: مسافات، تواريخ، slicer"
            autoComplete="off"
            className="min-w-0 flex-1 bg-transparent px-3 text-base outline-none placeholder:text-muted [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                input.current?.focus();
              }}
              aria-label="مسح البحث"
              className="grid w-11 place-items-center text-muted -outline-offset-2 hover:text-ink"
            >
              <X className="size-5" aria-hidden />
            </button>
          )}
          <output
            htmlFor="q"
            className="flex shrink-0 items-center border-s border-line px-4 text-sm text-muted tabular-nums"
          >
            {items.length} أمر
          </output>
        </div>
      </div>

      <div className="mt-2 grid gap-x-10 gap-y-4 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <aside className="min-w-0 space-y-4 lg:sticky lg:top-24 lg:space-y-7 lg:self-start">
          <Filter
            label="المحاضرة"
            value={lecture}
            onChange={setLecture}
            options={lectures.map((l) => ({
              id: l.id,
              label: l.name.replace("المحاضرة ", ""),
              count: found.filter((c) => c.lecture === l.id && (!topic || c.topic === topic)).length,
            }))}
          />
          <Filter
            label="الموضوع"
            value={topic}
            onChange={setTopic}
            options={topics.map((t) => ({
              ...t,
              count: found.filter((c) => c.topic === t.id && (!lecture || c.lecture === lecture)).length,
            }))}
          />
          {filtered && (
            <button
              type="button"
              onClick={reset}
              className="min-h-11 text-sm font-medium text-accent underline-offset-4 hover:underline lg:px-3.5"
            >
              مسح الفلاتر
            </button>
          )}
        </aside>

        {items.length > 0 ? (
          <CommandList items={items} />
        ) : (
          <div className="rounded-lg border border-dashed border-line-strong px-6 py-14 text-center">
            <p className="font-semibold">مفيش أوامر مطابقة</p>
            <p className="mt-1 text-sm text-muted">جرّب كلمة تانية بالعربي أو الإنجليزي، أو امسح الفلاتر.</p>
            <button
              type="button"
              onClick={reset}
              className="mt-5 min-h-11 rounded-md bg-accent px-5 font-medium text-on-accent"
            >
              عرض كل الأوامر
            </button>
          </div>
        )}
      </div>
    </>
  );
}

function Filter<T extends string | number>({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: T | null;
  onChange: (v: T | null) => void;
  options: { id: T; label: string; count: number }[];
}) {
  const item =
    "flex min-h-11 shrink-0 items-center justify-between gap-3 rounded-md border border-line bg-surface px-3.5 text-sm font-medium whitespace-nowrap hover:border-line-strong aria-pressed:border-accent aria-pressed:bg-accent-soft aria-pressed:text-accent lg:min-h-10 lg:border-transparent lg:bg-transparent lg:hover:border-transparent lg:hover:bg-sunken lg:aria-pressed:border-transparent lg:aria-pressed:bg-accent-soft";
  return (
    <div role="group" aria-label={label}>
      <p className="mb-1.5 text-sm font-semibold lg:px-3.5">{label}</p>
      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 py-0.5 sm:-mx-6 sm:px-6 lg:mx-0 lg:flex-col lg:gap-0.5 lg:overflow-visible lg:px-0">
        <button type="button" aria-pressed={value === null} onClick={() => onChange(null)} className={item}>
          الكل
        </button>
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            aria-pressed={value === o.id}
            disabled={o.count === 0 && value !== o.id}
            onClick={() => onChange(value === o.id ? null : o.id)}
            className={`${item} disabled:cursor-default disabled:opacity-45`}
          >
            <bdi>{o.label}</bdi>
            <span className="font-normal text-muted tabular-nums">{o.count}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
