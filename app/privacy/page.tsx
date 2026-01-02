import { Container } from "@/components/Container";
import { Card } from "@/components/Card";
import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "حریم خصوصی",
  description: `سیاست حریم خصوصی وب‌سایت ${site.name}.`,
};

export default function PrivacyPage() {
  return (
    <Container className="py-16">
      <Card className="prose prose-invert max-w-none">
        <h1>حریم خصوصی</h1>
        <p>
          این یک متن نمونه است و برای لانچ اولیه مناسب است. شما می‌توانید بعداً آن را
          با متن حقوقی دقیق‌تر جایگزین کنید.
        </p>
        <h2>چه اطلاعاتی جمع‌آوری می‌شود؟</h2>
        <p>
          به‌صورت پیش‌فرض، این سایت اطلاعات شخصی را جمع‌آوری نمی‌کند. اگر شما از
          طریق ایمیل با ما تماس بگیرید، محتوای ایمیل شما تنها برای پاسخ‌گویی استفاده می‌شود.
        </p>
        <h2>کوکی‌ها</h2>
        <p>
          در نسخه فعلی، کوکی خاصی برای رهگیری تنظیم نشده است (مگر سرویس‌های خارجی که بعداً اضافه کنید).
        </p>
        <h2>ارتباط</h2>
        <p>
          برای هر سوال درباره حریم خصوصی می‌توانید به ایمیل سایت پیام بدهید.
        </p>
      </Card>
    </Container>
  );
}
