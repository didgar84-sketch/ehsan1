import { Container } from "@/components/Container";
import { Card } from "@/components/Card";
import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "شرایط استفاده",
  description: `شرایط استفاده از وب‌سایت ${site.name}.`,
};

export default function TermsPage() {
  return (
    <Container className="py-16">
      <Card className="prose prose-invert max-w-none">
        <h1>شرایط استفاده</h1>
        <p>
          این متن نمونه است و برای لانچ اولیه طراحی شده. توصیه می‌شود پس از لانچ،
          نسخه نهایی حقوقی را با توجه به خدمات واقعی خود تنظیم کنید.
        </p>
        <h2>محتوا</h2>
        <p>
          محتوای آموزشی سایت برای اطلاع‌رسانی عمومی است و می‌تواند در طول زمان تغییر کند.
        </p>
        <h2>رزرو و پرداخت</h2>
        <p>
          جزئیات رزرو جلسات و پرداخت (در صورت وجود) در زمان هماهنگی اعلام می‌شود.
        </p>
        <h2>سلب مسئولیت</h2>
        <p>
          نتایج آموزشی به عوامل مختلف بستگی دارد. ما بهترین تلاش را برای کیفیت تدریس و مسیر یادگیری انجام می‌دهیم.
        </p>
      </Card>
    </Container>
  );
}
