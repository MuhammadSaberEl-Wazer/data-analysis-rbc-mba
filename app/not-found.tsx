import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-2xl font-bold">الصفحة دي مش موجودة</h1>
      <Link href="/" className="mt-4 inline-block font-medium text-accent underline underline-offset-4">
        ارجع لكل الأوامر
      </Link>
    </div>
  );
}
