import Link from "next/link";
import { Container } from "@/components/Container";
import { Card } from "@/components/Card";

export default function NotFound() {
  return (
    <Container className="py-20">
      <Card>
        <h1 className="text-2xl font-semibold text-white">صفحه پیدا نشد</h1>
        <p className="mt-3 text-white/70 leading-8">
          احتمالاً لینک اشتباه است یا صفحه جابه‌جا شده. از صفحه اصلی ادامه دهید.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-xl bg-sky-400/90 px-5 py-3 text-sm font-semibold text-black hover:bg-sky-300"
        >
          بازگشت به صفحه اصلی
        </Link>
      </Card>
    </Container>
  );
}
