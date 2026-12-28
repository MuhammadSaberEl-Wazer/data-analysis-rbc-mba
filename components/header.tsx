"use client";

import { Moon, Sun } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "الأوامر" },
  { href: "/lectures/1", label: "المحاضرات", match: "/lectures" },
  { href: "/tools", label: "الأدوات" },
  { href: "/power-bi", label: "Power BI" },
  { href: "/charts", label: "الرسوم البيانية" },
  { href: "/shortcuts", label: "الاختصارات" },
  { href: "/files", label: "الملفات" },
];

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {}
}

export function Header() {
  const path = usePathname();
  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 px-4 sm:px-6">
        <Link href="/" className="flex min-h-14 items-center text-lg font-bold">
          مرجع تحليل البيانات
        </Link>
        <nav
          aria-label="الرئيسية"
          className="no-scrollbar order-last -mx-4 flex w-[calc(100%+2rem)] overflow-x-auto px-1 sm:px-3 md:order-none md:mx-0 md:w-auto md:px-0"
        >
          {links.map((l) => {
            const active = l.match ? path.startsWith(l.match) : path === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className="flex min-h-11 shrink-0 items-center border-b-2 border-transparent px-3 text-sm font-medium text-muted -outline-offset-2 hover:text-ink aria-[current=page]:border-accent aria-[current=page]:text-ink md:min-h-14"
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="تبديل الوضع الفاتح والغامق"
          className="ms-auto grid size-11 place-items-center rounded-md text-muted hover:bg-sunken hover:text-ink"
        >
          <Moon className="size-5 dark:hidden" aria-hidden />
          <Sun className="hidden size-5 dark:block" aria-hidden />
        </button>
      </div>
    </header>
  );
}
