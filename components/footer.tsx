import { author } from "@/lib/site";

const icon = { viewBox: "0 0 24 24", fill: "currentColor", className: "size-5 shrink-0", "aria-hidden": true } as const;
const link =
  "flex min-h-11 items-center gap-2 rounded-md border border-line bg-surface px-4 text-sm font-medium hover:border-line-strong hover:text-accent";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-6 sm:px-6 md:flex-row md:items-center md:justify-between md:gap-10">
        <p className="max-w-prose text-sm text-muted">
          مادة تحليل البيانات مع د. هبة الله حسن. الخطوات مجمّعة من ملاحظات الزملاء في الجروب، ومعاها توضيحات مضافة.
        </p>
        <div className="shrink-0">
          <p className="mb-2 text-sm text-muted">
            لأي ملاحظة أو تصحيح، تواصل مع <span className="font-medium text-ink">{author.name}</span>
          </p>
          <div className="flex flex-wrap gap-2">
            <a href={author.whatsapp} target="_blank" rel="noreferrer" className={link}>
              <svg {...icon}>
                <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.200-.4.700-1.300.1-.2 0-.3 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.100-.7.300-.2.300-.9.900-.9 2.100s.9 2.400 1 2.600c.1.200 1.800 2.700 4.300 3.800 1.600.7 2.200.7 3 .6.5-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.1-1.200 0-.1-.2-.2-.4-.3Z" />
              </svg>
              واتساب
            </a>
            <a href={author.linkedin} target="_blank" rel="noreferrer" className={link}>
              <svg {...icon}>
                <path d="M20.400 2H3.600A1.600 1.600 0 0 0 2 3.600v16.800A1.600 1.600 0 0 0 3.600 22h16.800a1.600 1.600 0 0 0 1.600-1.600V3.600A1.600 1.600 0 0 0 20.400 2ZM8 19H5V9.500h3V19ZM6.500 8.200a1.700 1.700 0 1 1 0-3.500 1.700 1.700 0 0 1 0 3.500ZM19 19h-3v-4.600c0-1.100 0-2.500-1.500-2.500s-1.800 1.200-1.800 2.400V19h-3V9.500h2.900v1.300c.4-.8 1.400-1.500 2.800-1.500 3 0 3.600 2 3.600 4.500V19Z" />
              </svg>
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
