import { Fragment } from "react";

/** اختصار كيبورد، دايمًا من الشمال لليمين */
export function Keys({ combo }: { combo: string }) {
  const parts = combo === "+" ? ["+"] : combo.split("+");
  return (
    <bdi dir="ltr" className="inline-flex items-center gap-1 whitespace-nowrap">
      {parts.map((k, i) => (
        <Fragment key={i}>
          {i > 0 && <span className="text-xs text-muted">+</span>}
          <kbd className="rounded border border-b-2 border-line-strong bg-surface px-1.5 py-0.5 font-sans text-[0.8125rem] leading-5 font-medium">
            {k}
          </kbd>
        </Fragment>
      ))}
    </bdi>
  );
}

/** بيحوّل `اسم` و{Ctrl+T} لشكلهم في الصفحة */
export function Rich({ text }: { text: string }) {
  return text.split(/(`[^`]+`|\{[^}]+\})/).map((part, i) => {
    if (part.startsWith("{")) return <Keys key={i} combo={part.slice(1, -1)} />;
    if (part.startsWith("`"))
      return (
        <bdi key={i} dir="ltr" className="rounded bg-sunken px-1.5 py-0.5 text-[0.9375em] font-medium">
          {part.slice(1, -1)}
        </bdi>
      );
    return <Fragment key={i}>{part}</Fragment>;
  });
}
