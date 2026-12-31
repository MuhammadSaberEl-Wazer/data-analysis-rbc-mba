/**
 * بيعمل ملفات PDF للموقع كله ولكل محاضرة، من صفحات /print بعد الـ build.
 * التشغيل: pnpm pdf  (محتاج Google Chrome على الجهاز)
 * الملفات بتتحفظ في public/downloads/pdf، وبعدها اعمل build تاني وارفعها مع الكود.
 */
import { createReadStream, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, resolve } from "node:path";
import { PDFDocument, rgb } from "pdf-lib";
import { chromium } from "playwright-core";

const OUT = resolve("out");
const DEST = resolve("public/downloads/pdf");
// اللينكات اللي جوه الـ PDF بتفتح الموقع المنشور
const SITE = "https://data-analysis-rbc-mba.vercel.app";

if (!existsSync(join(OUT, "print.html"))) {
  console.error("مفيش build. شغّل pnpm build الأول.");
  process.exit(1);
}

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".woff2": "font/woff2",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".json": "application/json",
};

const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const file = [path, `${path}.html`, join(path, "index.html")]
    .map((p) => join(OUT, p))
    .find((p) => p.startsWith(OUT) && existsSync(p) && statSync(p).isFile());
  if (!file) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream" });
  createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const local = `http://127.0.0.1:${server.address().port}`;

const lectureIds = readdirSync(join(OUT, "print/lectures"))
  .filter((f) => f.endsWith(".html"))
  .map((f) => Number.parseInt(f))
  .sort((a, b) => a - b);

const jobs = [
  { route: "/print", file: "all.pdf", title: "مرجع تحليل البيانات: كل المحاضرات" },
  ...lectureIds.map((id) => ({ route: `/print/lectures/${id}`, file: `lecture-${id}.pdf`, title: `مرجع تحليل البيانات: المحاضرة ${id}` })),
];

const mm = 72 / 25.4;
const browser = await chromium.launch({ channel: "chrome" });
const context = await browser.newContext({ colorScheme: "light", locale: "ar-EG" });
await context.addInitScript(() => localStorage.setItem("theme", "light"));
mkdirSync(DEST, { recursive: true });

for (const job of jobs) {
  const page = await context.newPage();
  await page.goto(local + job.route, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate((site) => {
    for (const a of document.querySelectorAll("a[href]")) {
      const href = a.getAttribute("href");
      if (href.startsWith("#")) continue;
      const url = new URL(a.href);
      if (url.origin === location.origin) a.href = site + url.pathname + url.hash;
    }
  }, SITE);
  await page.emulateMedia({ media: "print" });

  const raw = await page.pdf({
    preferCSSPageSize: true,
    printBackground: true,
    displayHeaderFooter: false,
    outline: true,
    tagged: true,
  });
  await page.close();

  // برواز خفيف في الحواف البيضا حوالين كل صفحة
  const doc = await PDFDocument.load(raw);
  for (const p of doc.getPages()) {
    const { width, height } = p.getSize();
    const inset = 8 * mm;
    p.drawRectangle({
      x: inset,
      y: inset,
      width: width - inset * 2,
      height: height - inset * 2,
      borderColor: rgb(0.8, 0.84, 0.82),
      borderWidth: 0.75,
    });
  }
  doc.setTitle(job.title, { showInWindowTitleBar: true });
  doc.setLanguage("ar");
  doc.setSubject("محاضرات مادة تحليل البيانات للدكتورة هبة الله حسن، RB College. تجميع الزملاء في مجموعة الدراسة، وبالأخص د. خالد صلاح.");
  doc.setCreator("");
  doc.setProducer("");
  const bytes = await doc.save();
  writeFileSync(join(DEST, job.file), bytes);
  console.log(job.file, doc.getPageCount(), "صفحة", Math.round(bytes.length / 1024), "KB");
}

await browser.close();
server.close();
